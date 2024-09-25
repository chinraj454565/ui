import BrandsTemplate from '@/modules/brands/templates';
import { useParams } from 'next/navigation';
import type { FC } from 'react';

interface BrandsPageProps {}

const BrandsPage: FC<BrandsPageProps> = () => {
	return (
		<>
			<BrandsTemplate />
		</>
	);
};

export default BrandsPage;
