'use client';
import { IAddress, ICart } from '@/modules/types/cart';
import { Anchor, Box, Button, Text, Title } from '@mantine/core';
import React, { useState } from 'react';
import ShippingAddressForm from '../forms/address/form';
import { AddressList } from './address-list';
import { api } from '@/api';
import { useQuery } from '@tanstack/react-query';

interface ShippingDetailProps {
	cart: ICart;
}

const ShippingDetail: React.FC<ShippingDetailProps> = ({ cart }) => {
	const [isEditing, setIsEditing] = useState(false);
	const [showAddressList, setShowAddressList] = useState(false);
	const [selectedAddressId, setSelectedAddressId] = useState<
		string | undefined
	>(cart?.shippingAddress?.id);

	const { data: customer } = useQuery({
		queryKey: ['customer'],
		queryFn: () => api.customer.getCurrentCustomer(),
	});

	const handleClose = () => {
		setIsEditing(false);
	};

	const handleEdit = (addressId: string) => {
		setSelectedAddressId(addressId);
		setIsEditing(true);
	};

	const handleRemove = (addressId: string) => {};

	const handleAddNewAddress = () => {
		setSelectedAddressId(undefined);
		setIsEditing(true);
	};

	const renderShippingAddress = () => (
		<div className='flex items-center justify-between'>
			<div className='text-sm flex flex-col gap-1'>
				<Text>{`${cart?.shippingAddress?.firstName} ${cart?.shippingAddress?.lastName}`}</Text>
				{cart?.shippingAddress?.address1 && (
					<Text>{cart?.shippingAddress?.address1}</Text>
				)}
				{cart?.shippingAddress?.address2 && (
					<Text>{cart?.shippingAddress?.address2}</Text>
				)}
				<Text>{`${cart?.shippingAddress?.city}, ${cart?.shippingAddress?.province} ${cart?.shippingAddress?.postalCode}`}</Text>
				<Text>{cart?.shippingAddress?.country}</Text>
				<Text>{cart?.shippingAddress?.phone}</Text>
			</div>
			<Anchor size='sm' onClick={() => setShowAddressList(true)}>
				Change
			</Anchor>
		</div>
	);

	return (
		<Box>
			<Title order={2} mb='md'>
				Shipping Address
			</Title>
			{isEditing ? (
				<ShippingAddressForm
					shippingAddress={cart?.shippingAddress}
					onClose={handleClose}
					cartId={cart?.id as string}
				/>
			) : showAddressList ? (
				<>
					<AddressList
						addresses={customer?.data?.data?.addresses as IAddress[]}
						onEdit={handleEdit}
						onRemove={handleRemove}
						onSelect={setSelectedAddressId}
						handleAddNewAddress={handleAddNewAddress}
						selectedAddressId={selectedAddressId as string}
					/>
					<Button onClick={() => {}} className='mt-4'>
						Save & Continue
					</Button>
					<div className='mt-4'>
						<Text>Ship to FedEx Pickup Location</Text>
						<Anchor size='sm'>Select a location near you</Anchor>
					</div>
				</>
			) : (
				renderShippingAddress()
			)}
		</Box>
	);
};

export default ShippingDetail;
