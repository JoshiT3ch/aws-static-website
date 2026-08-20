resource "aws_cloudwatch_dashboard" "portfolio" {
  dashboard_name = "portfolio-website-monitoring"

  dashboard_body = jsonencode({
    widgets = [
      {
        type   = "metric"
        x      = 0
        y      = 0
        width  = 12
        height = 6

        properties = {
          title  = "CloudFront Requests"
          region = "us-east-1"

          metrics = [
            [
              "AWS/CloudFront",
              "Requests",
              "DistributionId",
              aws_cloudfront_distribution.portfolio.id,
              "Region",
              "Global"
            ]
          ]

          period = 300
          stat   = "Sum"
          view   = "timeSeries"
        }
      },

      {
        type   = "metric"
        x      = 12
        y      = 0
        width  = 12
        height = 6

        properties = {
          title  = "CloudFront 4xx Error Rate"
          region = "us-east-1"

          metrics = [
            [
              "AWS/CloudFront",
              "4xxErrorRate",
              "DistributionId",
              aws_cloudfront_distribution.portfolio.id,
              "Region",
              "Global"
            ]
          ]

          period = 300
          stat   = "Average"
          view   = "timeSeries"
          yAxis = {
            left = {
              min = 0
              max = 100
            }
          }
        }
      },

      {
        type   = "metric"
        x      = 0
        y      = 6
        width  = 12
        height = 6

        properties = {
          title  = "CloudFront 5xx Error Rate"
          region = "us-east-1"

          metrics = [
            [
              "AWS/CloudFront",
              "5xxErrorRate",
              "DistributionId",
              aws_cloudfront_distribution.portfolio.id,
              "Region",
              "Global"
            ]
          ]

          period = 300
          stat   = "Average"
          view   = "timeSeries"
          yAxis = {
            left = {
              min = 0
              max = 100
            }
          }
        }
      }
    ]
  })
}

resource "aws_sns_topic" "portfolio_alerts" {
  provider = aws.us_east_1

  name = "portfolio-website-alerts"
}

resource "aws_cloudwatch_metric_alarm" "cloudfront_5xx" {
  provider = aws.us_east_1

  alarm_name        = "portfolio-cloudfront-high-5xx-errors"
  alarm_description = "Triggers when the CloudFront 5xx error rate is unusually high."

  namespace   = "AWS/CloudFront"
  metric_name = "5xxErrorRate"

  dimensions = {
    DistributionId = aws_cloudfront_distribution.portfolio.id
    Region         = "Global"
  }

  statistic           = "Average"
  period              = 300
  evaluation_periods  = 2
  datapoints_to_alarm = 2

  threshold           = 5
  comparison_operator = "GreaterThanOrEqualToThreshold"

  treat_missing_data = "notBreaching"

  alarm_actions = [
    aws_sns_topic.portfolio_alerts.arn
  ]
}

resource "aws_sns_topic_subscription" "portfolio_email" {
  provider = aws.us_east_1

  topic_arn = aws_sns_topic.portfolio_alerts.arn
  protocol  = "email"
  endpoint  = var.alert_email
}