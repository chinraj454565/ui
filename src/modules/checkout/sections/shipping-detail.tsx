'use client';
import { IAddress, ICart } from '@/modules/types/cart';
import { Anchor, Text } from '@mantine/core';
import React, { useState } from 'react';
import ShippingAddressForm from '../forms/address/form';
import { Button, Group, Radio } from '@mantine/core';

interface ShippingDetailProps {
	cart: ICart;
}

const AddressList = ({
	addresses,
	onEdit,
	onRemove,
	onSelect,
	selectedAddressId,
}: {
	addresses: IAddress[];
	onEdit: (addressId: string) => void;
	onRemove: (addressId: string) => void;
	onSelect: (addressId: string) => void;
	selectedAddressId: string;
}) => (
	<Radio.Group value={selectedAddressId} onChange={onSelect}>
		<Group direction='column' spacing='md'>
			{addresses.map((address) => (
				<div
					key={address.id}
					className='flex items-center justify-between w-full'
				>
					<Radio
						value={address.id}
						label={
							<div className='text-sm flex flex-col gap-1'>
								<Text>{`${address.firstName} ${address.lastName}${
									address.isDefault ? ' (Default)' : ''
								}`}</Text>
								{address.address1 && <Text>{address.address1}</Text>}
								{address.address2 && <Text>{address.address2}</Text>}
								<Text>{`${address.city}, ${address.province} ${address.postalCode}`}</Text>
								<Text>{address.country}</Text>
								<Text>{address.phone}</Text>
							</div>
						}
					/>
					<div>
						<Anchor size='sm' onClick={() => onEdit(address.id)}>
							Edit
						</Anchor>
						<Anchor
							size='sm'
							className='ml-2'
							onClick={() => onRemove(address.id)}
						>
							Remove
						</Anchor>
					</div>
				</div>
			))}
		</Group>
	</Radio.Group>
);

const ShippingDetail: React.FC<ShippingDetailProps> = ({ cart }) => {
	const [isEditing, setIsEditing] = useState(false);

	const { shippingAddress } = cart;

	const handleClose = () => {
		setIsEditing(false);
	};

	const [editingAddressId, setEditingAddressId] = useState<string | null>(null);
	const [selectedAddressId, setSelectedAddressId] = useState<
		string | undefined
	>(shippingAddress?.id);

	const handleEdit = (addressId: string) => {
		setEditingAddressId(addressId);
		setIsEditing(true);
	};

	const handleRemove = (addressId: string) => {
		// Implement remove logic
	};

	const handleAddNewAddress = () => {
		setEditingAddressId(null);
		setIsEditing(true);
	};

	if (isEditing) {
		return (
			<ShippingAddressForm
				cartId={cart.id}
				shippingAddress={cart.shippingAddress}
				onClose={() => setIsEditing(false)}
			/>
		);
	}

	return (
		// <Box>
		// 	<Title order={2} mb='md'>
		// 		Shipping Address
		// 	</Title>
		// 	{isEditing ? (
		// 		<ShippingAddressForm
		// 			shippingAddress={shippingAddress}
		// 			onClose={handleClose}
		// 			cartId={cart.id}
		// 		/>
		// 	) : (
		// 		<div className='flex items-center justify-between'>
		// 			<div className='text-sm flex flex-col gap-1'>
		// 				<Text>{`${shippingAddress?.firstName} ${shippingAddress?.lastName}`}</Text>
		// 				{shippingAddress?.address1 && (
		// 					<Text>{shippingAddress?.address1}</Text>
		// 				)}
		// 				{shippingAddress?.address2 && (
		// 					<Text>{shippingAddress?.address2}</Text>
		// 				)}
		// 				<Text>{`${shippingAddress?.city}, ${shippingAddress?.province} ${shippingAddress?.postalCode}`}</Text>
		// 				<Text>{shippingAddress?.country}</Text>
		// 				<Text>{shippingAddress?.phone}</Text>
		// 			</div>
		// 			<Anchor size='sm' onClick={() => setIsEditing(true)}>
		// 				Change
		// 			</Anchor>
		// 		</div>
		// 	)}
		// </Box>

		<div>
			<AddressList
				addresses={[cart?.shippingAddress]}
				onEdit={handleEdit}
				onRemove={handleRemove}
				onSelect={setSelectedAddressId}
				selectedAddressId={selectedAddressId}
			/>
			<Button onClick={handleAddNewAddress} className='mt-4'>
				Add shipping address
			</Button>
			<div className='mt-4'>
				<Text>Ship to FedEx Pickup Location</Text>
				<Anchor size='sm'>Select a location near you</Anchor>
			</div>
		</div>
	);
};

export default ShippingDetail;
