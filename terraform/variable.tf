variable "alert_email" {
  description = "Email address that receives CloudWatch alerts"
  type        = string
  sensitive   = true
}