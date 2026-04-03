"use client"

import { Card, Text, Title, Badge, Loader, Center, Stack, List, ThemeIcon, Button } from "@mantine/core"
import { FaCheck, FaClock, FaTimes, FaGift, FaChartLine, FaLink, FaMoneyBillWave } from "react-icons/fa"
import { useState, type FC } from "react"
import { useAffiliateRequest } from "../queries/use-affiliate-request"
import { useAffiliateSettings } from "../queries/use-affiliate-settings"
import AffiliateRequestForm from "../forms/request/form"
import Link from "next/link"

interface AffiliateRegisterTemplateProps {}

const AffiliateRegisterTemplate: FC<AffiliateRegisterTemplateProps> = () => {
  const { data: request, isLoading: requestLoading, error } = useAffiliateRequest()
  const { data: settings, isLoading: settingsLoading } = useAffiliateSettings()
  const [showReapplyForm, setShowReapplyForm] = useState(false)

  if (requestLoading || settingsLoading) {
    return (
      <Center py="xl">
        <Loader />
      </Center>
    )
  }

  // Check if affiliate program is enabled
  if (settings && !settings.enabled) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card shadow="sm" padding="xl" radius="md" withBorder>
          <Stack align="center" gap="md">
            <Title order={2}>Affiliate Program</Title>
            <Text c="dimmed" ta="center">
              Our affiliate program is currently not available. Please check back later.
            </Text>
          </Stack>
        </Card>
      </div>
    )
  }

  // If user has a request, show status
  if (request) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card shadow="sm" padding="xl" radius="md" withBorder>
          <Stack align="center" gap="md">
            <Title order={2}>Affiliate Application Status</Title>

            {request.status === "PENDING" && (
              <>
                <Badge
                  size="xl"
                  color="yellow"
                  leftSection={<FaClock size={14} />}
                >
                  Pending Review
                </Badge>
                <Text c="dimmed" ta="center">
                  Your application is currently being reviewed by our team.
                  We&apos;ll notify you via email once a decision has been made.
                </Text>
              </>
            )}

            {request.status === "APPROVED" && (
              <>
                <Badge
                  size="xl"
                  color="green"
                  leftSection={<FaCheck size={14} />}
                >
                  Approved
                </Badge>
                <Text ta="center">
                  Congratulations! Your affiliate application has been approved.
                </Text>
                <Link
                  href="/account/affiliates"
                  className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition"
                >
                  Go to Affiliate Dashboard
                </Link>
              </>
            )}

            {request.status === "REJECTED" && !showReapplyForm && (
              <>
                <Badge
                  size="xl"
                  color="red"
                  leftSection={<FaTimes size={14} />}
                >
                  Not Approved
                </Badge>
                <Text c="dimmed" ta="center">
                  Unfortunately, your application was not approved at this time.
                </Text>
                {request.reason && (
                  <Card bg="red.0" p="md" radius="md" w="100%">
                    <Text size="sm" c="red.8">
                      <strong>Reason:</strong> {request.reason}
                    </Text>
                  </Card>
                )}
                <Text size="sm" c="dimmed" ta="center">
                  You can update your information and reapply below.
                </Text>
                <Button
                  onClick={() => setShowReapplyForm(true)}
                  className="bg-primary hover:bg-primary/90"
                >
                  Reapply
                </Button>
              </>
            )}

            {request.status === "REJECTED" && showReapplyForm && (
              <div className="w-full">
                <AffiliateRequestForm
                  reapply
                  existingRequest={request}
                  onSuccess={() => setShowReapplyForm(false)}
                />
              </div>
            )}

            <Text size="sm" c="dimmed" mt="md">
              Applied on: {new Date(request.createdAt).toLocaleDateString()}
            </Text>
          </Stack>
        </Card>
      </div>
    )
  }

  // Show registration form
  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Benefits Section */}
        <div>
          <Title order={2} mb="lg">
            Join Our Affiliate Program
          </Title>
          <Text c="dimmed" mb="xl">
            Partner with Beauty Barn and earn commissions by promoting our authentic
            Korean beauty products to your audience.
          </Text>

          <Title order={4} mb="md">
            Why Become an Affiliate?
          </Title>
          <List
            spacing="md"
            icon={
              <ThemeIcon color="pink" size={24} radius="xl">
                <FaCheck size={12} />
              </ThemeIcon>
            }
          >
            <List.Item
              icon={
                <ThemeIcon color="green" size={24} radius="xl">
                  <FaMoneyBillWave size={12} />
                </ThemeIcon>
              }
            >
              <Text fw={500}>Competitive Commissions</Text>
              <Text size="sm" c="dimmed">
                Earn {settings?.defaultCommissionRate || 5}% on every sale
              </Text>
            </List.Item>
            <List.Item
              icon={
                <ThemeIcon color="blue" size={24} radius="xl">
                  <FaLink size={12} />
                </ThemeIcon>
              }
            >
              <Text fw={500}>Unique Tracking Links</Text>
              <Text size="sm" c="dimmed">
                Get personalized links for products and brands
              </Text>
            </List.Item>
            <List.Item
              icon={
                <ThemeIcon color="orange" size={24} radius="xl">
                  <FaChartLine size={12} />
                </ThemeIcon>
              }
            >
              <Text fw={500}>Real-time Analytics</Text>
              <Text size="sm" c="dimmed">
                Track your clicks, conversions, and earnings
              </Text>
            </List.Item>
            <List.Item
              icon={
                <ThemeIcon color="pink" size={24} radius="xl">
                  <FaGift size={12} />
                </ThemeIcon>
              }
            >
              <Text fw={500}>{settings?.cookieDurationDays || 30}-Day Cookie Window</Text>
              <Text size="sm" c="dimmed">
                Earn commissions on purchases within {settings?.cookieDurationDays || 30} days
              </Text>
            </List.Item>
          </List>
        </div>

        {/* Application Form */}
        <Card shadow="sm" padding="xl" radius="md" withBorder>
          <Title order={3} mb="lg">
            Apply Now
          </Title>
          <AffiliateRequestForm />
        </Card>
      </div>
    </div>
  )
}

export default AffiliateRegisterTemplate
