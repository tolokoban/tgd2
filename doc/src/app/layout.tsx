import { Theme, ModalProvider } from "@tolokoban/ui";

import { version } from "../../../package.json";
import { isRouteEqualTo, makeGoto } from "./routes";
import type { RoutePath } from "./types";

import Style from "./layout.module.css";

export default function Layout({ children }: { children: React.ReactNode }) {
	return (
		<ModalProvider>
			<div className={Style.layout}>
				<aside>
					<button
						className={classFor("/")}
						type="button"
						onClick={makeGoto("/")}
					>
						Welcome
					</button>
					<button
						className={classFor("/articles")}
						type="button"
						onClick={makeGoto("/articles")}
					>
						Examples
					</button>
					<button
						className={classFor("/tools")}
						type="button"
						onClick={makeGoto("/tools")}
					>
						Tools
					</button>
					<button
						className={classFor("/api")}
						type="button"
						onClick={makeGoto("/api")}
					>
						Reference
					</button>
					<div>
						@tolokoban/tgd v<b>{version}</b>
					</div>
				</aside>
				<main>
					<div className={Style.content}>{children}</div>
				</main>
			</div>
		</ModalProvider>
	);
}

function classFor(route: RoutePath) {
	return Theme.classNames.join(isRouteEqualTo(route) && Style.active);
}
