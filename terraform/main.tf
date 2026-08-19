data "aws_caller_identity" "current" {}

resource "aws_s3_bucket" "portfolio" {
  bucket = "cloud-portfolio-joshihoy-116645331362-ap-southeast-1-an"
}

