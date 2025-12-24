import { Progress, Text, Group } from '@mantine/core';
import { FC } from 'react';

interface ProgressBarProps {
  value: number;
  label: string;
  color?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  showPercentage?: boolean;
}

const ProgressBar: FC<ProgressBarProps> = ({
  value,
  label,
  color = 'blue',
  size = 'md',
  showPercentage = true,
}) => {
  return (
    <div className="w-full">
      <Group justify="space-between" mb={4}>
        <Text size="sm" fw={500}>{label}</Text>
        {showPercentage && (
          <Text size="sm" c="dimmed">{Math.round(value)}%</Text>
        )}
      </Group>
      <Progress
        value={value}
        color={color}
        size={size}
        radius="md"
        animated
        transitionDuration={300}
      />
    </div>
  );
};

export default ProgressBar;