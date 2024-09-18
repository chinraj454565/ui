// import { useColorMode } from "@/modules/common/hooks/useColorMode"
import type { FC } from 'react';
import { ToastContainer } from 'react-toastify';

interface ToasterProps {}

const Toaster: FC<ToasterProps> = () => {
	// const [colorMode] = useColorMode()
	return (
		<ToastContainer
			position='top-right'
			stacked
			// theme={colorMode === "dark" ? "dark" : "light"}
			theme={'light'}
		/>
	);
};

export default Toaster;
