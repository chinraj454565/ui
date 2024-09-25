import { usePathname, useRouter, useSearchParams } from 'next/navigation';

export const usePagination = () => {
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();
	const PAGE_SIZES = [10, 15, 20, 50, 100, 150, 200, 500, 1000];

	// const [sortStatus, setSortStatus] = useState<DataTableSortStatus<any>>(() => {
	//   const sortParam = searchParams.get("sort")
	//   if (sortParam) {
	//     const [columnAccessor, direction] = sortParam.split(":")
	//     return { columnAccessor, direction: direction as "asc" | "desc" }
	//   }
	//   return { columnAccessor: "", direction: "asc" } // Default value
	// })

	// const tablePaginationParams = (response: IApiResponse<any>) => {
	//   if (response?.data?.length > 0) {
	//     const { meta } = response
	//     const { total, currentPage, perPage, lastPage } = meta ?? {}

	//     return {
	//       totalRecords: total,
	//       page: currentPage ?? 1,
	//       recordsPerPage: +(searchParams.get("limit") ?? 10),
	//       sortStatus,
	//       onSortStatusChange: (status: DataTableSortStatus<any>) => {
	//         setSortStatus(status)
	//         const params = new URLSearchParams(searchParams)
	//         params.set(
	//           "sort",
	//           `${status.columnAccessor as string}:${status.direction}`
	//         )
	//         router.push(`${pathname}?${params.toString()}`)
	//       },
	//       onPageChange: (page: number) => {
	//         const params = new URLSearchParams(searchParams)
	//         params.set("page", page.toString())
	//         router.push(`${pathname}?${params.toString()}`)
	//       },
	//       withTableBorder: true,
	//       recordsPerPageOptions: PAGE_SIZES,
	//       onRecordsPerPageChange: (size: number) => {
	//         const params = new URLSearchParams(searchParams)
	//         params.set("limit", size.toString())
	//         router.push(`${pathname}?${params.toString()}`)
	//       },
	//     }
	//   }

	//   return {
	//     totalRecords: 0,
	//     page: 1,
	//     recordsPerPage: 10,
	//     onPageChange: () => {},
	//   }
	// }

	const requestParams = () => {
		return {
			page: +(searchParams.get('page') ?? 1),
			limit: +(searchParams.get('limit') ?? 10),
			search: searchParams.get('search') ?? '',
			searchFields: searchParams.get('searchFields') ?? '',
			sort: searchParams.get('sort') ?? '',
		};
	};

	return { requestParams };
};
