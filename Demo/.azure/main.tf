#region Terraform Backend and Providers
terraform {
  backend "azurerm" {
  }
  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
      version = ">= 4.36.0"
    }
    godaddy-dns = {
      source  = "registry.terraform.io/veksh/godaddy-dns"
      version = ">= 0.3.12"
    }
  }

  required_version = ">= 1.1.0"
}
#endregion

#region Providers
provider "azurerm" {
  features {
    key_vault {
      purge_soft_delete_on_destroy    = true
      recover_soft_deleted_key_vaults = true
    }
  }
  tenant_id       = var.tenant_id
  subscription_id = var.subscription_id
}

# keys from env
provider "godaddy-dns" {
  api_key    = var.godaddy_api_key
  api_secret = var.godaddy_api_secret

}
#endregion

#region Azure resource group

# Resource group for the application
resource "azurerm_resource_group" "msal_selenium_demo" {
  name     = "rg-${var.repo.short_name}"
  location = var.region.long_name
}
#endregion

#region Azure Key Vault


data "azurerm_client_config" "current" {}
# Key Vault for storing secrets
# Uncomment and configure the Key Vault resource if needed
resource "azurerm_key_vault" "msal_selenium_demo" {
  name                        = "kv-${var.repo.short_name}"
  location                    = azurerm_resource_group.msal_selenium_demo.location
  resource_group_name         = azurerm_resource_group.msal_selenium_demo.name
  enabled_for_disk_encryption = true
  tenant_id                   = var.tenant_id
  soft_delete_retention_days  = 7
  purge_protection_enabled    = false

  sku_name = "standard"

  access_policy {
    tenant_id = var.tenant_id
    object_id = data.azurerm_client_config.current.object_id

    storage_permissions = [
      "Get",
    ]

    certificate_permissions = [
      "Create",
      "Delete",
      "DeleteIssuers",
      "Get",
      "GetIssuers",
      "Import",
      "List",
      "ListIssuers",
      "ManageContacts",
      "ManageIssuers",
      "SetIssuers",
      "Update",
    ]

    key_permissions = [
      "Backup",
      "Create",
      "Decrypt",
      "Delete",
      "Encrypt",
      "Get",
      "Import",
      "List",
      "Purge",
      "Recover",
      "Restore",
      "Sign",
      "UnwrapKey",
      "Update",
      "Verify",
      "WrapKey",
    ]

    secret_permissions = [
      "Backup",
      "Delete",
      "Get",
      "List",
      "Purge",
      "Recover",
      "Restore",
      "Set",
    ]
  }
}

# Data source to fetch secrets from Azure Key Vault
# Uncomment and configure the data source if needed
# data "azurerm_key_vault_secret" "example_var" {
#   name         = "valueOfSecret"
#   key_vault_id = azurerm_key_vault.msal_selenium_demo.id
# }

#endregion

#region Log Analytics Workspace and Application Insights

# Log Analytics Workspace for monitoring
resource "azurerm_log_analytics_workspace" "msal_selenium_demo" {

  depends_on = [azurerm_resource_group.msal_selenium_demo]

  name                = "managed-${var.repo.short_name}-ws"
  location            = var.region.location
  resource_group_name = azurerm_resource_group.msal_selenium_demo.name
  sku                 = "PerGB2018"
  retention_in_days   = 30
  tags = {
    Area = var.repo.name
  }
}

# User-assigned managed identity for the application
resource "azurerm_user_assigned_identity" "msal_selenium_demo" {
  depends_on = [azurerm_resource_group.msal_selenium_demo]


  name                = "${var.repo.short_name}-mi"
  location            = var.region.location
  resource_group_name = azurerm_resource_group.msal_selenium_demo.name
  tags = {
    Area = var.repo.name
  }
}
#endregion

#region App Service

# Windows Web App for hosting the application
resource "azurerm_windows_web_app" "msal_selenium_demo" {
  depends_on = [azurerm_resource_group.msal_selenium_demo, azurerm_user_assigned_identity.msal_selenium_demo]


  name                       = var.repo.short_name
  location                   = var.region.location
  resource_group_name        = azurerm_resource_group.msal_selenium_demo.name
  service_plan_id            = "/subscriptions/${var.subscription_id}/resourceGroups/${var.app_service_plan.resource_group}/providers/Microsoft.Web/serverFarms/${var.app_service_plan_name}"
  https_only                 = true
  client_certificate_enabled = false
  # client_certificate_mode    = "Required" # Uncomment if you want to enforce client certificates

  tags = {
    Area = var.repo.name
  }

  app_settings = {
    "ApplicationInsightsAgent_EXTENSION_VERSION" = "~2"
    "XDT_MicrosoftApplicationInsights_Mode"      = "default"

    "WEBSITE_NODE_DEFAULT_VERSION"            = "~${var.app_services.node_version}"
    "XDT_MicrosoftApplicationInsights_NodeJS" = "1"
  }

  site_config {
    always_on         = false
    http2_enabled     = true
    default_documents = ["index.html"]
    application_stack {
      current_stack = "node"
      node_version  = "~${var.app_services.node_version}"
    }

    # Default application mapping for root path
    virtual_application {
      virtual_path  = "/"                   # The virtual path you want to map
      physical_path = "site\\wwwroot\\dist" # The physical path in the web app
      preload       = true                  # Optional: Preload the application
    }
  }

}

#endregion

#region GoDaddy DNS records

# go daddy settings for DNS records
resource "godaddy-dns_record" "c_name" {
  depends_on = [azurerm_windows_web_app.msal_selenium_demo]

  domain = "${var.repo.name}.com"
  type   = "CNAME"
  name   = "www"
  data   = "${var.repo.name}.azurewebsites.net."
  ttl    = 3600 # Set TTL to 1 hour

  lifecycle {
    ignore_changes        = [data]
    create_before_destroy = true
  }
}
resource "godaddy-dns_record" "txt" {
  depends_on = [azurerm_windows_web_app.msal_selenium_demo]


  domain = "${var.repo.name}.com"
  type   = "TXT"
  name   = "asuid"
  data   = azurerm_windows_web_app.msal_selenium_demo.custom_domain_verification_id
  ttl    = 3600 # Set TTL to 1 hour

  lifecycle {
    ignore_changes        = [data]
    create_before_destroy = true
  }
}
resource "godaddy-dns_record" "txt_www" {
  depends_on = [azurerm_windows_web_app.msal_selenium_demo]


  domain = "${var.repo.name}.com"
  type   = "TXT"
  name   = "asuid.www"
  data   = azurerm_windows_web_app.msal_selenium_demo.custom_domain_verification_id
  ttl    = 3600 # Set TTL to 1 hour

  lifecycle {
    ignore_changes        = [data]
    create_before_destroy = true
  }
}
locals {
  app_service_inbound_ip_web = azurerm_windows_web_app.msal_selenium_demo.outbound_ip_address_list[length(azurerm_windows_web_app.msal_selenium_demo.outbound_ip_address_list) - 1]
}
#note: if this cert fails make sure godaddy-dns_record.a_record is empty in dns records on GoDaddy.com
resource "godaddy-dns_record" "a_record" {
  depends_on = [azurerm_windows_web_app.msal_selenium_demo]


  domain = "${var.repo.name}.com"
  type   = "A"
  name   = "@"
  data   = local.app_service_inbound_ip_web # Use the last outbound IP address from the web app
  ttl    = 600                              # Set TTL to 10 minutes

  lifecycle {
    ignore_changes        = [data]
    create_before_destroy = true
  }
}
#endregion

#region Custom Domain and DNS Records

locals {
  domain_names = {
    web     = "${var.repo.name}.com",
    www_web = "www.${var.repo.name}.com",
  }
}
locals {
  dns_types = ["web", "www_web"]
}

resource "azurerm_dns_zone" "msal_selenium_demo" {
  for_each = toset(local.dns_types)

  name                = local.domain_names[each.value]
  resource_group_name = azurerm_resource_group.msal_selenium_demo.name
}

resource "azurerm_app_service_custom_hostname_binding" "msal_selenium_demo" {
  depends_on = [
    azurerm_resource_group.msal_selenium_demo,
    azurerm_windows_web_app.msal_selenium_demo,
  ]
  for_each = toset(local.dns_types)

  hostname            = local.domain_names[each.value]
  app_service_name    = azurerm_windows_web_app.msal_selenium_demo.name
  resource_group_name = azurerm_resource_group.msal_selenium_demo.name
  lifecycle {
    ignore_changes = [ssl_state, thumbprint]
  }
}

# todo get these to work with www and non www domains
resource "azurerm_app_service_managed_certificate" "msal_selenium_demo" {
  depends_on = [
    azurerm_app_service_custom_hostname_binding.msal_selenium_demo
  ]

  custom_hostname_binding_id = azurerm_app_service_custom_hostname_binding.msal_selenium_demo["www_web"].id
  lifecycle {
    ignore_changes        = [thumbprint]
    create_before_destroy = true
  }
}

resource "azurerm_app_service_certificate_binding" "msal_selenium_demo" {
  depends_on = [
    azurerm_app_service_managed_certificate.msal_selenium_demo,
    azurerm_app_service_custom_hostname_binding.msal_selenium_demo
  ]

  hostname_binding_id = azurerm_app_service_custom_hostname_binding.msal_selenium_demo["www_web"].id
  certificate_id      = azurerm_app_service_managed_certificate.msal_selenium_demo.id
  ssl_state           = "SniEnabled"
  lifecycle {
    ignore_changes = [ssl_state, thumbprint]
  }
}
# resource "azurerm_app_service_managed_certificate" "msal_selenium_demo" {
#   depends_on = [
#     azurerm_app_service_custom_hostname_binding.msal_selenium_demo
#   ]
#   for_each = toset(local.dns_types)

#   custom_hostname_binding_id = azurerm_app_service_custom_hostname_binding.msal_selenium_demo[each.value].id
#   lifecycle {
#     ignore_changes        = [thumbprint]
#     create_before_destroy = true
#   }
# }

# resource "azurerm_app_service_certificate_binding" "msal_selenium_demo" {
#   depends_on = [
#     azurerm_app_service_managed_certificate.msal_selenium_demo,
#     azurerm_app_service_custom_hostname_binding.msal_selenium_demo
#   ]
#   for_each = toset(local.dns_types)

#   hostname_binding_id = azurerm_app_service_custom_hostname_binding.msal_selenium_demo[each.value].id
#   certificate_id      = azurerm_app_service_managed_certificate.msal_selenium_demo[each.value].id
#   ssl_state           = "SniEnabled"
#   lifecycle {
#     ignore_changes = [ssl_state, thumbprint]
#   }
# }

#endregion

