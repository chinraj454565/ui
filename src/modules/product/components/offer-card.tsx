'use client';

import { Card, Text, Group, Badge } from '@mantine/core';
import { FaTag, FaTruck, FaPercent, FaMoneyBillWave } from 'react-icons/fa';
import { Discount } from '@/modules/types/discount';

interface OfferCardProps {
  offer: Discount;
  showCouponCode?: boolean;
  onCopy?: (code: string) => void;
  compact?: boolean;
}

export default function OfferCard({ offer, showCouponCode = true, onCopy, compact = true }: OfferCardProps) {
  const getIcon = () => {
    if (offer.freeShipping) {
      return <FaTruck size={16} color="#31D490" />;
    }
    if (offer.type === 'PERCENTAGE') {
      return <FaPercent size={16} color="#962E3C" />;
    }
    return <FaMoneyBillWave size={16} color="#962E3C" />;
  };

  const getOfferText = () => {
    if (offer.freeShipping && offer.value > 0) {
      return offer.type === 'PERCENTAGE'
        ? `${offer.value}% OFF + Free Shipping`
        : `₹${offer.value} OFF + Free Shipping`;
    }

    if (offer.freeShipping) {
      return 'Free Shipping';
    }

    if (offer.type === 'PERCENTAGE') {
      return `${offer.value}% OFF`;
    }

    return `₹${offer.value} OFF`;
  };

  const getSubText = () => {
    if (offer.freeShipping && !offer.value) {
      return offer.minimumOrderAmount
        ? `On orders above ₹${offer.minimumOrderAmount}`
        : 'On all orders';
    }

    if (showCouponCode) {
      return `COUPON: ${offer.code}`;
    }

    return null;
  };

  const handleCopy = () => {
    if (onCopy && showCouponCode) {
      onCopy(offer.code);
    }
  };

  return (
    <Card
      p={compact ? "xs" : "sm"}
      radius="md"
      withBorder
      style={{
        borderColor: offer.freeShipping ? "#F1FAF5" : "#F6E4E8",
        backgroundColor: compact ? "transparent" : (offer.freeShipping ? "#F1FAF5" : "#FEF6F6"),
        cursor: showCouponCode && onCopy ? "pointer" : "default",
        transition: "all 0.2s ease",
      }}
      onClick={handleCopy}
      className="offer-card"
    >
      <Group gap={8} wrap="nowrap" align="center">
        {getIcon()}

        <div style={{ flex: 1, minWidth: 0 }}>
          <Text
            size={compact ? "sm" : "md"}
            fw={600}
            c={offer.freeShipping ? "#31D490" : "#962E3C"}
            style={{ lineHeight: 1.2 }}
          >
            {getOfferText()}
          </Text>

          {getSubText() && (
            <Text
              size={compact ? "xs" : "sm"}
              c="dimmed"
              style={{ lineHeight: 1.2 }}
            >
              {getSubText()}
            </Text>
          )}
        </div>

        {showCouponCode && onCopy && (
          <Badge
            variant="outline"
            size="xs"
            color="#962E3C"
            style={{
              borderColor: "#962E3C",
              flexShrink: 0
            }}
          >
            Copy
          </Badge>
        )}
      </Group>
    </Card>
  );
}
