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
  Pagination,
} from "@mantine/core";
import {
  FaPlus,
  FaLink,
  FaChartLine,
  FaMoneyBillWave,
  FaExclamationTriangle,
} from "react-icons/fa";
import { useEffect, useState } from "react";
import type { FC } from "react";
import { useQueryState } from "nuqs";
import { useAffiliateDashboard } from "../queries/use-affiliate-dashboard";
import { useAffiliateCommissions } from "../queries/use-affiliate-commissions";
import { useAffiliateLinks } from "../queries/use-affiliate-links";
import StatsCards from "../components/stats-cards";
import EarningsSummary from "../components/earnings-summary";
import PaymentSettings from "../components/payment-settings";
import LinkCard from "../components/link-card";
import CommissionTable from "../components/commission-table";
import CreateLinkModal from "../modals/create-link-modal";
import Link from "next/link";

interface AffiliateDashboardTemplateProps {}

const LINKS_PER_PAGE = 9;

const AffiliateDashboardTemplate: FC<AffiliateDashboardTemplateProps> = () => {
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [tabParam, setTabParam] = useQueryState("tab", {
    shallow: true,
  });
  const [legacyTab, setLegacyTab] = useQueryState("tabs", {
    shallow: true,
  });
  const [linksPage, setLinksPage] = useQueryState("page", {
    shallow: true,
  });
  const activeTab = tabParam || legacyTab || "overview";
  const currentLinksPage = Math.max(1, Number(linksPage) || 1);

  const { data: dashboard, isLoading, error } = useAffiliateDashboard();
  const { data: allCommissions } = useAffiliateCommissions();
  const { data: linksResponse, isLoading: isLinksLoading } = useAffiliateLinks(
    {
      page: currentLinksPage,
      limit: LINKS_PER_PAGE,
    },
    { enabled: activeTab === "links" }
  );

  const paginatedLinks = linksResponse?.data ?? [];
  const linksMeta = linksResponse?.meta;
  const totalLinks = linksMeta?.total ?? dashboard?.links?.length ?? 0;

  // Get base URL for affiliate links
  const baseUrl = typeof window !== "undefined" ? window.location.origin : "";

  useEffect(() => {
    if (!tabParam && legacyTab) {
      setTabParam(legacyTab);
      setLegacyTab(null);
    }
  }, [legacyTab, setLegacyTab, setTabParam, tabParam]);

  useEffect(() => {
    if (
      activeTab === "links" &&
      linksMeta?.lastPage &&
      currentLinksPage > linksMeta.lastPage
    ) {
      setLinksPage(linksMeta.lastPage.toString());
    }
  }, [activeTab, currentLinksPage, linksMeta?.lastPage, setLinksPage]);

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
        value={activeTab}
        onChange={(value) => {
          setTabParam(value ?? "overview");
          setLegacyTab(null);
        }}
      >
        <Tabs.List>
          <Tabs.Tab value="overview" leftSection={<FaChartLine size={14} />}>
            Overview
          </Tabs.Tab>
          <Tabs.Tab value="links" leftSection={<FaLink size={14} />}>
            My Links ({totalLinks})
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
                    onClick={() => setTabParam("links")}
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
                onClick={() => setTabParam("commissions")}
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

            {isLinksLoading ? (
              <Center py="xl">
                <Loader size="sm" />
              </Center>
            ) : paginatedLinks.length > 0 ? (
              <Stack gap="lg">
                <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="md">
                  {paginatedLinks.map((link) => (
                    <LinkCard key={link.id} link={link} baseUrl={baseUrl} />
                  ))}
                </SimpleGrid>

                {linksMeta && (
                  <Group justify="space-between" align="center">
                    <Text size="sm" c="dimmed">
                      Showing{" "}
                      {(linksMeta.currentPage - 1) * linksMeta.perPage + 1}-
                      {Math.min(
                        linksMeta.currentPage * linksMeta.perPage,
                        linksMeta.total
                      )}{" "}
                      of {linksMeta.total} links
                    </Text>

                    <Pagination
                      total={linksMeta.lastPage}
                      value={linksMeta.currentPage}
                      onChange={(page) => setLinksPage(page.toString())}
                      size="sm"
                    />
                  </Group>
                )}
              </Stack>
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
