# __generated__ by Terraform
# Please review these resources and move them into your main configuration files.

# __generated__ by Terraform from "E1ZX4GER0CWQF"
resource "aws_cloudfront_distribution" "portfolio" {
  aliases             = []
  anycast_ip_list_id  = null
  comment             = null
  default_root_object = "index.html"
  enabled             = true
  http_version        = "http2"
  is_ipv6_enabled     = true
  price_class         = "PriceClass_All"
  retain_on_delete    = false
  staging             = false
  tags = {
    Name = "cloud-portfolio-distribution"
  }
  tags_all = {
    Name = "cloud-portfolio-distribution"
  }
  wait_for_deployment = true
  web_acl_id          = null
  default_cache_behavior {
    allowed_methods            = ["GET", "HEAD"]
    cache_policy_id            = "658327ea-f89d-4fab-a63d-7e88639e58f6"
    cached_methods             = ["GET", "HEAD"]
    compress                   = true
    default_ttl                = 0
    field_level_encryption_id  = null
    max_ttl                    = 0
    min_ttl                    = 0
    origin_request_policy_id   = null
    realtime_log_config_arn    = null
    response_headers_policy_id = null
    smooth_streaming           = false
    target_origin_id           = "cloud-portfolio-joshihoy-116645331362-ap-southeast-1-an.s3.ap-southeast-1.amazonaws.com-msrolmtjhvb"
    trusted_key_groups         = []
    trusted_signers            = []
    viewer_protocol_policy     = "redirect-to-https"
    grpc_config {
      enabled = false
    }
  }
  origin {
    connection_attempts         = 3
    connection_timeout          = 10
    domain_name                 = "cloud-portfolio-joshihoy-116645331362-ap-southeast-1-an.s3.ap-southeast-1.amazonaws.com"
    origin_access_control_id    = "E1VRKMJSYZRD74"
    origin_id                   = "cloud-portfolio-joshihoy-116645331362-ap-southeast-1-an.s3.ap-southeast-1.amazonaws.com-msrolmtjhvb"
    origin_path                 = null
    response_completion_timeout = 0
  }
  restrictions {
    geo_restriction {
      locations        = []
      restriction_type = "none"
    }
  }
  viewer_certificate {
    acm_certificate_arn            = null
    cloudfront_default_certificate = true
    iam_certificate_id             = null
    minimum_protocol_version       = "TLSv1"
    ssl_support_method             = null
  }
}
