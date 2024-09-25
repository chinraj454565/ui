import CategoryTemplate from '@/modules/categories/templates/single';
import type { FC } from 'react';

interface PageProps {
	params: {
		handler: string;
	};
}

const Page: FC<PageProps> = ({ params }) => {
	const { handler } = params;
	return (
		<>
			<CategoryTemplate type='products' handler={handler} />
		</>
	);
};

export default Page;
