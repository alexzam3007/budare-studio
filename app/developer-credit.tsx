import Image from "next/image";
import azLogo from "../img/Logo minimalista AZ Digital Technology.png";

type DeveloperCreditProps = {
	href?: string;
};

export function DeveloperCredit({ href }: DeveloperCreditProps) {
	const brand = (
		<Image className="developer-credit-logo" src={azLogo} alt="AZ. Digital Technology" sizes="115px" />
	);

	return (
		<div className="developer-credit">
			<span className="developer-credit-label" lang="en">Designed &amp; Developed by</span>
			{href ? (
				<a className="developer-credit-brand" href={href}>{brand}</a>
			) : (
				<span className="developer-credit-brand">{brand}</span>
			)}
		</div>
	);
}
