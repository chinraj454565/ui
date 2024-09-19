'use client';
import { IAddress } from '@/modules/types/cart';
import { Anchor, Button, Group, Radio, Text } from '@mantine/core';

export const AddressList = ({
	addresses,
	onEdit,
	onRemove,
	handleAddNewAddress,
	onSelect,
	selectedAddressId,
}: {
	addresses: IAddress[];
	handleAddNewAddress: () => void;
	onEdit: (addressId: string) => void;
	onRemove: (addressId: string) => void;
	onSelect: (addressId: string) => void;
	selectedAddressId: string;
}) => (
	<>
		<Radio.Group value={selectedAddressId} onChange={onSelect}>
			<Group>
				{addresses?.map((address) => {
					if (!address) return null;
					return (
						<div
							key={address?.id}
							className='flex items-center justify-between w-full'
						>
							<Radio
								// value={address?.isDefault}
								checked={address?.isDefault}
								label={
									<div className='text-sm flex flex-col gap-1'>
										<Text>{`${address?.firstName} ${address?.lastName}${
											address?.isDefault ? ' (Default)' : ''
										}`}</Text>
										{address?.address1 && <Text>{address?.address1}</Text>}
										{address?.address2 && <Text>{address?.address2}</Text>}
										<Text>{`${address?.city}, ${address?.province} ${address?.postalCode}`}</Text>
										<Text>{address?.country}</Text>
										<Text>{address?.phone}</Text>
									</div>
								}
							/>
							<div>
								<Anchor size='sm' onClick={() => onEdit(address?.id)}>
									Edit
								</Anchor>
								<Anchor
									size='sm'
									className='ml-2'
									onClick={() => onRemove(address?.id)}
								>
									Remove
								</Anchor>
							</div>
						</div>
					);
				})}
			</Group>
		</Radio.Group>
		<Button onClick={handleAddNewAddress} className='mt-4'>
			Add shipping address
		</Button>
	</>
);
