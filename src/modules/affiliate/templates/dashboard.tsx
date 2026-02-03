"use client";

import {
  Card,
  Text,
  Title,
  Loader,
  Center,
  Stack,
  Button,
  Group,
  Tabs,
  SimpleGrid,
  Alert,
} from "@mantine/core";
import {
  FaPlus,
  FaLink,
  FaChartLine,
  FaMoneyBillWave,
  FaExclamationTriangle,
} from "react-icons/fa";
import { useState } from "react";
import type { FC } from "react";
import { useQueryState } from "nuqs";
import { useAffiliateDashboard } from "../queries/use-affiliate-dashboard";
import { useAffiliateCommissions } from "../queries/use-affiliate-commissions";
import StatsCards from "../components/stats-cards";
import EarningsSummary from "../components/earnings-summary";
import PaymentSettings from "../components/payment-settings";
import LinkCard from "../components/link-card";
import CommissionTable from "../components/commission-table";
import CreateLinkModal from "../modals/create-link-modal";
import Link from "next/link";

interface AffiliateDashboardTemplateProps {}

const AffiliateDashboardTemplate: FC<AffiliateDashboardTemplateProps> = () => {
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useQueryState("tab", {
    shallow: true,
    defaultValue: "overview",
  });

  const { data: dashboard, isLoading, error } = useAffiliateDashboard();
  const { data: allCommissions } = useAffiliateCommissions();

  // Get base URL for affiliate links
  const baseUrl = typeof window !== "undefined" ? window.location.origin : "";

  if (isLoading) {
    return (
      <Center py="xl">
        <Loader />
      </Center>
    );
  }

  if (error) {
    // User is not an affiliate
    return (
      <Card shadow="sm" padding="xl" radius="md" withBorder>
        <Stack align="center" gap="md">
          <FaExclamationTriangle size={48} className="text-yellow-500" />
          <Title order={3}>Not an Affiliate Yet</Title>
          <Text c="dimmed" ta="center">
            You need to be an approved affiliate to access this dashboard.
          </Text>
          <Link href="/affiliate">
            <Button className="bg-primary">Apply to Become an Affiliate</Button>
          </Link>
        </Stack>
      </Card>
    );
  }

  if (!dashboard) {
    return (
      <Alert color="yellow" icon={<FaExclamationTriangle />}>
        Unable to load dashboard data. Please try again later.
      </Alert>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Group justify="space-between">
        <div>
          <Title order={3}>Affiliate Dashboard</Title>
          <Text c="dimmed" size="sm">
            Track your performance and manage your affiliate links
          </Text>
        </div>
        <Button
          leftSection={<FaPlus size={14} />}
          onClick={() => setCreateModalOpen(true)}
          className="bg-primary"
        >
          Create Link
        </Button>
      </Group>

      {/* Stats Cards */}
      <StatsCards stats={dashboard.stats} />

      {/* Tabs */}
      <Tabs
        value={activeTab || "overview"}
        onChange={(value) => setActiveTab(value ?? "overview")}
      >
        <Tabs.List>
          <Tabs.Tab value="overview" leftSection={<FaChartLine size={14} />}>
            Overview
          </Tabs.Tab>
          <Tabs.Tab value="links" leftSection={<FaLink size={14} />}>
            My Links ({dashboard.links?.length || 0})
          </Tabs.Tab>
          <Tabs.Tab
            value="commissions"
            leftSection={<FaMoneyBillWave size={14} />}
          >
            Commissions
          </Tabs.Tab>
        </Tabs.List>

        {/* Overview Tab */}
        <Tabs.Panel value="overview" pt="md">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Earnings Summary & Payment Settings */}
            <div className="md:col-span-1 space-y-6">
              <EarningsSummary stats={dashboard.stats} />
              <PaymentSettings
                upiId={dashboard.affiliate?.upiId}
                approvedAmount={dashboard.stats?.approvedCommission || 0}
              />
            </div>

            {/* Recent Links */}
            <div className="md:col-span-2">
              <Card shadow="sm" padding="lg" radius="md" withBorder>
                <Group justify="space-between" mb="md">
                  <Text size="lg" fw={600}>
                    Recent Links
                  </Text>
                  <Button
                    variant="subtle"
                    size="xs"
                    onClick={() => setActiveTab("links")}
                  >
                    View All
                  </Button>
                </Group>

                {dashboard.links && dashboard.links.length > 0 ? (
                  <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
                    {dashboard.links.slice(0, 4).map((link) => (
                      <LinkCard key={link.id} link={link} baseUrl={baseUrl} />
                    ))}
                  </SimpleGrid>
                ) : (
                  <Stack align="center" py="xl">
                    <FaLink size={32} className="text-gray-300" />
                    <Text c="dimmed">No links created yet</Text>
                    <Button
                      variant="light"
                      size="sm"
                      onClick={() => setCreateModalOpen(true)}
                    >
                      Create Your First Link
                    </Button>
                  </Stack>
                )}
              </Card>
            </div>
          </div>

          {/* Recent Commissions */}
          <Card shadow="sm" padding="lg" radius="md" withBorder mt="md">
            <Group justify="space-between" mb="md">
              <Text size="lg" fw={600}>
                Recent Commissions
              </Text>
              <Button
                variant="subtle"
                size="xs"
                onClick={() => setActiveTab("commissions")}
              >
                View All
              </Button>
            </Group>
            <CommissionTable
              commissions={dashboard.recentCommissions?.slice(0, 5) || []}
            />
          </Card>
        </Tabs.Panel>

        {/* Links Tab */}
        <Tabs.Panel value="links" pt="md">
          <Card shadow="sm" padding="lg" radius="md" withBorder>
            <Group justify="space-between" mb="md">
              <Text size="lg" fw={600}>
                All Affiliate Links
              </Text>
              <Button
                leftSection={<FaPlus size={12} />}
                size="sm"
                onClick={() => setCreateModalOpen(true)}
                className="bg-primary"
              >
                Create Link
              </Button>
            </Group>

            {dashboard.links && dashboard.links.length > 0 ? (
              <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="md">
                {dashboard.links.map((link) => (
                  <LinkCard key={link.id} link={link} baseUrl={baseUrl} />
                ))}
              </SimpleGrid>
            ) : (
              <Stack align="center" py="xl">
                <FaLink size={48} className="text-gray-300" />
                <Text c="dimmed" ta="center">
                  No affiliate links yet.
                  <br />
                  Create your first link to start earning!
                </Text>
                <Button
                  onClick={() => setCreateModalOpen(true)}
                  className="bg-primary"
                >
                  Create Your First Link
                </Button>
              </Stack>
            )}
          </Card>
        </Tabs.Panel>

        {/* Commissions Tab */}
        <Tabs.Panel value="commissions" pt="md">
          <Card shadow="sm" padding="lg" radius="md" withBorder>
            <CommissionTable
              commissions={allCommissions || dashboard.recentCommissions || []}
            />
          </Card>
        </Tabs.Panel>
      </Tabs>

      {/* Create Link Modal */}
      <CreateLinkModal
        opened={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
      />
    </div>
  );
};

export default AffiliateDashboardTemplate;
