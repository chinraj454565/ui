'use client';

import { FC, useEffect, useState } from 'react';
import Link from 'next/link';
import { Anchor, Button, ScrollArea, Text } from '@mantine/core';
import { usePathname } from 'next/navigation';
import Menu from '../../ui/menu';
import { useCategories } from '@/modules/categories/queries/use-categories';

interface ICategory {
	id: string;
	name: string;
	description: string;
	handle: string;
	imageId: string | null;
	parentId: string | null;
	createdAt: string;
	updatedAt: string;
	deletedAt: string | null;
	rank: number;
	metadata: any | null;
	createdById: string;
	image: any | null;
	parent: ICategory | null;
	children: ICategory[];
}

interface MenuItem {
	label: string;
	href: string;
	subItems: MenuItem[];
}

const LowerNavbar: FC = () => {
	const pathname = usePathname();
	const { categories, isLoading } = useCategories({});
	const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

	useEffect(() => {
		if (categories) {
			const transformedMenuItems = transformCategoriesToMenuItems(categories);
			setMenuItems(transformedMenuItems);
		}
	}, [categories]);

	const transformCategoriesToMenuItems = (
		categories: ICategory[]
	): MenuItem[] => {
		const topLevelCategories = categories.filter((cat) => !cat.parentId);

		return topLevelCategories.map((category) => ({
			label: category.name,
			href: `/product-category/${category.handle}`,
			subItems: getSubItems(category, categories),
		}));
	};

	const getSubItems = (
		category: ICategory,
		allCategories: ICategory[]
	): MenuItem[] => {
		const children = allCategories.filter(
			(cat) => cat.parentId === category.id
		);

		return children.map((child) => ({
			label: child.name,
			href: `/product-category/${child.handle}`,
			subItems: getSubItems(child, allCategories),
		}));
	};

	const renderSubItems = (item: MenuItem) => {
		return (
			<ul className='w-full'>
				{item?.subItems?.map((subItem) => (
					<li key={subItem?.href}>
						<Text
							component={Link}
							href={subItem?.href}
							fw='bold'
							size='sm'
							className='hover:underline'
						>
							{subItem?.label}
						</Text>
						{subItem?.subItems && subItem?.subItems?.length > 0 && (
							<ul>
								{subItem?.subItems?.map((nestedItem) => (
									<li key={nestedItem?.href}>
										<Text
											component={Link}
											href={nestedItem?.href}
											size='xs'
											className='hover:underline'
										>
											{nestedItem?.label}
										</Text>
									</li>
								))}
							</ul>
						)}
					</li>
				))}
			</ul>
		);
	};

	const renderTopLevelCategories = () => {
		if (isLoading) {
			return <div>Loading categories...</div>;
		}

		return menuItems.map((item) => (
			<Menu key={item?.href} href={item?.href} render={item?.label}>
				<div className='flex'>{renderSubItems(item)}</div>
			</Menu>
		));
	};


	return (
		<>
			<div className='bg-primary hidden mb-4 md:flex items-center'>
				<div className='relative w-full'>
					<div className='container flex'>{renderTopLevelCategories()}</div>
				</div>
			</div>
			{pathname === '/' && (
				<ScrollArea h={60} className='w-full md:hidden mt-3'>
					<div className='flex container gap-2'>
						{menuItems.map((item) => (
							<Button
								component={Link}
								variant='default'
								key={item?.href}
								href={item?.href}
								className='w-full overflow-visible'
							>
								{item?.label}
							</Button>
						))}
					</div>
				</ScrollArea>
			)}
		</>
	);
};

export default LowerNavbar;
