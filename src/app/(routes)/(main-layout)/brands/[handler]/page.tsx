import BrandsTemplate from '@/modules/brands/templates';
import CategoryTemplate from '@/modules/categories/templates/single';
import { useParams } from 'next/navigation';
import type { FC } from 'react';

interface BrandsPageProps {
	params: {
		handler: string;
	};
}

const BrandsPage: FC<BrandsPageProps> = ({ params }) => {
	const { handler } = params;
	return (
		<>
			<CategoryTemplate type='brands' handler={handler} />
		</>
	);
};

export default BrandsPage;
