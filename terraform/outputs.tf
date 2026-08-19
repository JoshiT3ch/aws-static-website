output "aws_account_id" {
  description = "AWS account currently used by Terraform"
  value       = data.aws_caller_identity.current.account_id
}

output "aws_identity_arn" {
  description = "AWS identity currently used by Terraform"
  value       = data.aws_caller_identity.current.arn
}