# -----------------------------------------------------
# Cognito User Pool for Minecraft Server Authentication
# -----------------------------------------------------

variable "MinecraftAdminUsername" {
  description = "The username for the default admin user in the Minecraft server."
  type        = string
}

variable "MinecraftAdminPassword" {
  description = "The temporary password for the default admin user in the Minecraft server. This should be changed immediately after the first login."
  type        = string
  sensitive   = true
}

variable "MinecraftAuthCallbackURL" {
  description = "The callback URL for the Minecraft server authentication. This should be the URL of the web UI or mod that will be used for authentication."
  type        = string
  default     = "http://localhost:3000/callback"
}

variable "MinecraftAuthLogoutURL" {
  description = "The logout URL for the Minecraft server authentication. This should be the URL of the web UI or mod that will be used for authentication."
  type        = string
  default     = "http://localhost:3000/logout"
}

variable "HostedUIDomain" {
  description = "The domain for the hosted UI."
  type        = string
  default     = "minecraft-auth"
}

# Create a user pool for managing users who have access to the Minecraft server.
resource "aws_cognito_user_pool" "MinecraftUserPool" {
  name = "MinecraftUserPool"
  admin_create_user_config {
    allow_admin_create_user_only = true

    invite_message_template {
      email_message = "You have been invited to join the Minecraft server! Your username is {username} and your temporary password is {####}. Please log in and change your password as soon as possible."
      email_subject = "Minecraft Server Invitation"
      sms_message   = "You have been invited to join the Minecraft server! Your username is {username} and your temporary password is {####}."
    }
  }
}

# Create a PKCE client for the user pool to allow for mod and webui authentication.
resource "aws_cognito_user_pool_client" "MinecraftPKCEClient" {
  name         = "MinecraftPKCEClient"
  user_pool_id = aws_cognito_user_pool.MinecraftUserPool.id

  generate_secret = false

  allowed_oauth_flows_user_pool_client = true
  callback_urls                        = [var.MinecraftAuthCallbackURL]
  default_redirect_uri                 = var.MinecraftAuthCallbackURL
  logout_urls                          = [var.MinecraftAuthLogoutURL]
  allowed_oauth_flows                  = ["code"]
  allowed_oauth_scopes                 = ["email", "openid", "profile"]
  supported_identity_providers         = ["COGNITO"]
}

# Create a user group for people that have access to the admin API of the Minecraft server.
resource "aws_cognito_user_group" "MinecraftAdminsGroup" {
  name         = "MinecraftAdminsGroup"
  user_pool_id = aws_cognito_user_pool.MinecraftUserPool.id
}

# Create a user group for people that have access to the player API of the Minecraft server.
resource "aws_cognito_user_group" "MinecraftPlayersGroup" {
  name         = "MinecraftPlayersGroup"
  user_pool_id = aws_cognito_user_pool.MinecraftUserPool.id
}

# Create a default user for the admin group to allow for initial login and setup of the server.
resource "aws_cognito_user" "DefaultAdminUser" {
  username             = var.MinecraftAdminUsername
  user_pool_id         = aws_cognito_user_pool.MinecraftUserPool.id
  temporary_password   = var.MinecraftAdminPassword
  force_alias_creation = false
  lifecycle {
    ignore_changes = [temporary_password]
  }
}

# Add the default admin user to the admin group.
resource "aws_cognito_user_in_group" "DefaultAdminMembership" {
  user_pool_id = aws_cognito_user_pool.MinecraftUserPool.id
  username     = aws_cognito_user.DefaultAdminUser.username
  group_name   = aws_cognito_user_group.MinecraftAdminsGroup.name
}

# Setup a domain to use for the hosted UI. 
resource "aws_cognito_user_pool_domain" "MinecraftUserPoolDomain" {
  domain       = var.HostedUIDomain
  user_pool_id = aws_cognito_user_pool.MinecraftUserPool.id
}

output "MinecraftUserPoolEndpoint" {
  value = aws_cognito_user_pool.MinecraftUserPool.endpoint
}

output "MinecraftAuthAuthority" {
	value = format("https://%s", aws_cognito_user_pool.MinecraftUserPool.endpoint)
}

output "MinecraftPKCEClientID" {
  value = aws_cognito_user_pool_client.MinecraftPKCEClient.id
}
