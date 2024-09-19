'use client';
import { api } from '@/api';
import { IApiError, IApiResponse } from '@/api/types';
import FloatingInput from '@/components/common/floating-input';
import { populateError } from '@/modules/core/lib/error';
import { IAddress, ICart } from '@/modules/types/cart';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@mantine/core';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosResponse } from 'axios';
import type { FC } from 'react';
import { useForm } from 'react-hook-form';
import { Checkbox, TextInput } from 'react-hook-form-mantine';
import { toast } from 'react-toastify';
import { ShippingAddressFormSchema, shippingAddressFormSchema } from './schema';

interface ShippingAddressFormProps {
	shippingAddress: IAddress | null | undefined;
	cartId: string;
	onClose: () => void;
}

const ShippingAddressForm: FC<ShippingAddressFormProps> = ({
	shippingAddress,
	cartId,
	onClose,
}) => {
	const form = useForm<ShippingAddressFormSchema>({
		defaultValues: {
			firstName: shippingAddress?.firstName || 'Aman',
			lastName: shippingAddress?.lastName || 'Test',
			phone: shippingAddress?.phone || '8123402929',
			street: shippingAddress?.address1 || 'Near Abd',
			additionalInfo: shippingAddress?.address2 || 'Door 2',
			zipCode: shippingAddress?.postalCode || '380021',
			city: shippingAddress?.city || 'Ahmedabad',
			state: shippingAddress?.country || 'Gujarat',
			isDefault: shippingAddress?.isDefault || false,
		},
		resolver: zodResolver(shippingAddressFormSchema),
	});

	const queryClient = useQueryClient();

	const mutation = useMutation({
		mutationFn: (data: ShippingAddressFormSchema) => {
			return api.cart.update(cartId, {
				shipping_address: {
					id: shippingAddress?.id,
					first_name: data.firstName,
					last_name: data.lastName,
					phone: data.phone,
					address_1: data.street,
					address_2: data.additionalInfo,
					city: data.city,
					province: data.state,
					postal_code: data.zipCode,
					metadata: {},
					is_default: data.isDefault,
				},
			});
		},
		onSuccess: (response) => {
			toast.success('Shipping address updated successfully.');
			onClose?.();
			queryClient.invalidateQueries({ queryKey: ['customer'] });
			queryClient.setQueryData(
				['cart'],
				(oldData?: AxiosResponse<IApiResponse<ICart>>) => {
					if (!oldData) return oldData;
					return {
						...oldData,
						data: {
							...oldData.data,
							data: response?.data?.data,
						},
					};
				}
			);
		},
		onError: (error: IApiError) => {
			populateError(form, error);
		},
	});

	const onSubmit = (data: ShippingAddressFormSchema) => {
		mutation.mutate(data);
	};

	return (
		<form
			onSubmit={form.handleSubmit(onSubmit)}
			className='flex flex-col gap-3 w-full'
		>
			<FloatingInput
				label='First Name'
				placeholder='First Name'
				renderInput={(props) => (
					<TextInput name='firstName' control={form.control} {...props} />
				)}
			/>
			<FloatingInput
				label='Last Name'
				placeholder='Last Name'
				renderInput={(props) => (
					<TextInput name='lastName' control={form.control} {...props} />
				)}
			/>

			<FloatingInput
				label='Phone (for delivery questions)'
				placeholder='Phone (for delivery questions)'
				renderInput={(props) => (
					<TextInput
						name='phone'
						{...props}
						control={form.control}
						maxLength={10}
						pattern='\d{10}'
						title='Please enter a 10-digit phone number'
					/>
				)}
			/>

			<FloatingInput
				label='Street Address'
				placeholder='Street Address'
				renderInput={(props) => (
					<TextInput name='street' control={form.control} {...props} />
				)}
			/>
			<FloatingInput
				label='Additional Info'
				placeholder='Door buzzer, building code, Apt#...etc (optional)'
				renderInput={(props) => (
					<TextInput name='additionalInfo' control={form.control} {...props} />
				)}
			/>
			<div className='flex gap-3'>
				<FloatingInput
					label='ZIP/Postal Code'
					placeholder='ZIP/Postal Code'
					renderInput={(props) => (
						<TextInput name='zipCode' control={form.control} {...props} />
					)}
				/>
				{form.getValues('zipCode').length > 0 ? (
					<>
						<FloatingInput
							label='City'
							placeholder='City'
							renderInput={(props) => (
								<TextInput name='city' control={form.control} {...props} />
							)}
						/>
						{/* <Select
							placeholder='State/Region'
							data={[{ value: 'TX', label: 'TX - Texas' }]}
							{...form.register('state', {
								onChange: (event) => {
									form.setValue('state', event);
								},
							})}
							style={{ flex: 1 }}
						/> */}
					</>
				) : (
					<div>Enter ZIP/Postal Code to see City and State/Region.</div>
				)}
			</div>

			<Checkbox
				name='isDefault'
				required={false}
				label='Set as default shipping address'
				control={form.control}
			/>
			<div className='flex justify-between mt-4'>
				<Button loading={mutation.isLoading} variant='filled' type='submit'>
					Save & Continue
				</Button>
				<Button onClick={onClose} variant='subtle'>
					Cancel
				</Button>
			</div>
		</form>
	);
};

export default ShippingAddressForm;
