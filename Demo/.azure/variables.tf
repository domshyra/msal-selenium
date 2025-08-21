variable "region" {
  description = "Azure region for resources"
  type = object({
    location      = string
    long_name     = string
    cert_province = string
    cert_country  = string
    cert_locality = string
  })
  default = {
    location      = "westus2"
    long_name     = "West US 2"
    cert_province = "OR"
    cert_country  = "US"
    cert_locality = "Portland"
  }
}

variable "app_service_plan" {
  description = "values for the app service"
  type = object({
    resource_group = string
  })
  default = {
    resource_group = "rg-asp"
  }
}

variable "repo" {
  description = "repository details"
  type = object({
    name       = string
    short_name = string
  })
  default = {
    name       = "msal-selenium"
    short_name = "RENAME-ME" # note this can only be 11 characters
  }
}

variable "app_services" {
  description = "values for the app service"
  type = object({
    types          = list(string)
    node_version   = string
    dotnet_version = string
  })
  default = {
    node_version = "22"
  }
}
#TODO? figure out how to use this in backend configuration
variable "backend" {
  description = "Backend configuration variables"
  type = object({
    container_name      = string
    key                 = string
    resource_group_name = string
  })
  default = {
    container_name      = "template-tfstate"
    key                 = "terraform.tfstate"
    resource_group_name = "rg-tfstate"
  }
}
#region private variables
variable "subscription_id" {
  sensitive   = true
  description = "from .env.local or yaml pipeline"
  type        = string
}
variable "tenant_id" {
  sensitive   = true
  description = "from .env.local or yaml pipeline"
  type        = string
}
variable "godaddy_api_key" {
  sensitive   = true
  description = "from .env.local or yaml pipeline"
  type        = string
}
variable "godaddy_api_secret" {
  sensitive   = true
  description = "from .env.local or yaml pipeline"
  type        = string
}
variable "app_service_plan_name" {
  sensitive   = true
  description = "from .env.local or yaml pipeline"
  type        = string
}
variable "backend_storage_account_name" {
  sensitive   = true
  description = "from .env.local or yaml pipeline"
  type        = string

}
#endregion 
