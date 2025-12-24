import { Box, Text, Group, Image, Badge, Stack } from '@mantine/core';
import { FC } from 'react';
import ProgressBar from './progress-bar';
import { TbGift } from 'react-icons/tb';
import { formatCurrency } from '../../../lib/utils/format-currency';
import { CartProgressGiftData } from '../types/progress';

interface GiftProgressProps {
  giftProgress: CartProgressGiftData;
  cartSubtotal: number;
}


const GiftProgress: FC<GiftProgressProps> = ({ giftProgress, cartSubtotal }) => {
  const { currentTier, nextTier, allTiers } = giftProgress;

  // Calculate progress percentage towards next tier or current tier
  const calculateProgress = () => {
    if (nextTier && currentTier) {
      const prevThreshold = currentTier.threshold;
      const nextThreshold = nextTier.threshold;
      const progress = ((cartSubtotal - prevThreshold) / (nextThreshold - prevThreshold)) * 100;
      return Math.min(100, Math.max(0, progress));
    }
    return currentTier ? 100 : 0; // All tiers achieved or no tier yet
  };

  const progressPercentage = calculateProgress();

  return (
    <Box className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg mb-4">
      <Group align="center" gap={8} mb={3}>
        <TbGift size={20} color="#9333EA" />
        <Text size="lg" fw={600} c="purple.9">
          Free Gift Progress
        </Text>
      </Group>

      {/* Progress Bar */}
      <ProgressBar
        value={progressPercentage}
        label={nextTier ? `Progress to next gift tier` : 'All gift tiers unlocked!'}
        color="purple"
        size="lg"
      />

      {/* Message */}
      <Text size="sm" mt={3} c="purple.7">
        {nextTier
          ? `You are ${formatCurrency(nextTier.amountAway)} away from your next free gift!`
          : currentTier?.achieved
          ? "Congratulations! You've unlocked all available gift tiers!"
          : currentTier
          ? `Add ${formatCurrency(currentTier.threshold - cartSubtotal)} more to get your first free gift!`
          : 'Start shopping to unlock free gifts!'
        }
      </Text>

      {/* Gift Tiers */}
      <Stack gap={2} mt={4}>
        {allTiers.map((tier, index) => (
          <Group key={index} align="center" gap={8}>
            <Box
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs fw-bold ${
                tier.achieved
                  ? 'bg-purple-500 text-white'
                  : 'bg-gray-200 text-gray-500'
              }`}
            >
              {tier.achieved ? '✓' : index + 1}
            </Box>
            <Text size="xs" flex={1}>
              Spend {formatCurrency(tier.threshold)} - Get {tier.products.length} free{' '}
              {tier.products.length === 1 ? 'gift' : 'gifts'}
            </Text>
            {tier.achieved && (
              <Badge color="purple" size="xs" variant="light">
                Unlocked
              </Badge>
            )}
          </Group>
        ))}
      </Stack>

      {/* Current/Next Gift Preview */}
      {(currentTier?.achieved || nextTier) && (
        <Group gap={12} mt={4} align="start">
          <Text size="sm" fw={500}>
            {currentTier?.achieved ? 'You will receive:' : 'Next gift:'}
          </Text>
          <Group gap={8}>
            {(currentTier?.achieved ? currentTier.products : nextTier?.products)?.map(
              (product) => (
                <Group key={product.id} gap={6}>
                  <Image
                    src={product.thumbnail}
                    alt={product.title}
                    w={40}
                    h={40}
                    radius="md"
                    fit="cover"
                  />
                  <Text size="xs" lineClamp={2} style={{ maxWidth: 120 }}>
                    {product.title}
                  </Text>
                </Group>
              )
            )}
          </Group>
        </Group>
      )}
    </Box>
  );
};

export default GiftProgress;