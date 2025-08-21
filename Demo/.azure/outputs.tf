
output "app_service_publish_profile_web" {
  value = azurerm_windows_web_app.msal_selenium_demo.id
}
output "app_service_client_id_web" {
  value = azurerm_user_assigned_identity.msal_selenium_demo.principal_id
}
output "app_service_inbound_ip_web" {
  value = azurerm_windows_web_app.msal_selenium_demo.outbound_ip_address_list[length(azurerm_windows_web_app.msal_selenium_demo.outbound_ip_address_list) - 1]
}
