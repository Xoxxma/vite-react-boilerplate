import { useTranslation } from "react-i18next";
import type { FunctionComponent } from "../common/types";

export const Home = (): FunctionComponent => {
	const { t, i18n } = useTranslation();

	const onTranslateButtonClick = async (): Promise<void> => {
		if (i18n.resolvedLanguage === "en") {
			await i18n.changeLanguage("es");
		} else {
			await i18n.changeLanguage("en");
		}
	};

	return (
		<div className="bg-blue-300 font-bold w-screen h-screen flex flex-col justify-center items-center gap-6">
			<p className="text-white text-6xl">{t("home.greeting")}</p>

			{/* Мой добавленный текст */}
			<p className="text-white text-2xl">
				Welcome to my project — this text was added for the assignment ✔️
			</p>

			<button
				className="hover:cursor-pointer bg-white text-blue-600 px-4 py-2 rounded-lg shadow-md hover:bg-gray-200 transition"
				type="submit"
				onClick={onTranslateButtonClick}
			>
				Translate
			</button>
		</div>
	);
};
