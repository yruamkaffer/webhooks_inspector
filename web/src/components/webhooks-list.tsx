import * as Dialog from "@radix-ui/react-dialog";
import { useSuspenseInfiniteQuery } from "@tanstack/react-query";
import { Loader2, Wand2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { webhookListSchema } from "../http/schemas/webhooks";
import { CodeBlock } from "./ui/code-block";
import { WebhooksListItem } from "./webhooks-list-item";

type GenerateResponse = {
	code: string;
};

export function WebhooksList() {
	const loadMoreRef = useRef<HTMLDivElement>(null);
	const observerRef = useRef<IntersectionObserver | null>(null);

	const [checkedWebhooksIds, setCheckedWebhooksIds] = useState<string[]>([]);
	const [generatedHandlerCode, setGeneratedHandlerCode] = useState<
		string | null
	>(null);
	const [isGenerating, setIsGenerating] = useState(false);
	const [generateError, setGenerateError] = useState<string | null>(null);

	const { data, hasNextPage, fetchNextPage, isFetchingNextPage } =
		useSuspenseInfiniteQuery({
			queryKey: ["webhooks"],
			queryFn: async ({ pageParam }) => {
				const url = new URL("http://127.0.0.1:3333/api/webhooks");

				if (pageParam) {
					url.searchParams.set("cursor", pageParam);
				}

				const response = await fetch(url);

				if (!response.ok) {
					throw new Error("Não foi possível carregar os webhooks.");
				}

				const responseData = await response.json();

				return webhookListSchema.parse(responseData);
			},
			getNextPageParam: (lastPage) => {
				return lastPage.nextCursor ?? undefined;
			},
			initialPageParam: undefined as string | undefined,
		});

	const webhooks = data.pages.flatMap((page) => page.webhooks);

	useEffect(() => {
		observerRef.current?.disconnect();

		observerRef.current = new IntersectionObserver(
			(entries) => {
				const entry = entries[0];

				if (entry?.isIntersecting && hasNextPage && !isFetchingNextPage) {
					void fetchNextPage();
				}
			},
			{
				threshold: 0.1,
			},
		);

		const loadMoreElement = loadMoreRef.current;

		if (loadMoreElement) {
			observerRef.current.observe(loadMoreElement);
		}

		return () => {
			observerRef.current?.disconnect();
		};
	}, [fetchNextPage, hasNextPage, isFetchingNextPage]);

	function handleCheckWebhook(checkedWebhookId: string) {
		setCheckedWebhooksIds((currentIds) => {
			if (currentIds.includes(checkedWebhookId)) {
				return currentIds.filter((webhookId) => webhookId !== checkedWebhookId);
			}

			return [...currentIds, checkedWebhookId];
		});
	}

	async function handleGenerateHandler() {
		if (checkedWebhooksIds.length === 0 || isGenerating) {
			return;
		}

		try {
			setIsGenerating(true);
			setGenerateError(null);

			const response = await fetch("http://127.0.0.1:3333/api/generate", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					webhookIds: checkedWebhooksIds,
				}),
			});

			const responseData: unknown = await response.json();

			if (!response.ok) {
				throw new Error(
					`Não foi possível gerar o handler. Erro ${response.status}.`,
				);
			}

			if (
				typeof responseData !== "object" ||
				responseData === null ||
				!("code" in responseData) ||
				typeof responseData.code !== "string"
			) {
				throw new Error("A API retornou uma resposta inválida.");
			}

			const data: GenerateResponse = {
				code: responseData.code,
			};

			setGeneratedHandlerCode(data.code);
		} catch (error) {
			setGenerateError(
				error instanceof Error
					? error.message
					: "Ocorreu um erro ao gerar o handler.",
			);
		} finally {
			setIsGenerating(false);
		}
	}

	const hasAnyWebhookChecked = checkedWebhooksIds.length > 0;
	const isDialogOpen = generatedHandlerCode !== null;

	return (
		<>
			<div className="flex-1 overflow-y-auto">
				<div className="space-y-1 p-2">
					<button
						type="button"
						disabled={!hasAnyWebhookChecked || isGenerating}
						className="mb-3 flex w-full items-center justify-center gap-3 rounded-lg bg-indigo-400 p-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
						onClick={handleGenerateHandler}
					>
						{isGenerating ? (
							<Loader2 className="size-4 animate-spin" />
						) : (
							<Wand2 className="size-4" />
						)}

						{isGenerating ? "Gerando..." : "Gerar handler"}
					</button>

					{generateError && (
						<p className="px-2 py-1 text-sm text-red-400">{generateError}</p>
					)}

					{webhooks.map((webhook) => (
						<WebhooksListItem
							key={webhook.id}
							webhook={webhook}
							onWebhookChecked={handleCheckWebhook}
							isWebhookChecked={checkedWebhooksIds.includes(webhook.id)}
						/>
					))}
				</div>

				{hasNextPage && (
					<div className="p-2" ref={loadMoreRef}>
						{isFetchingNextPage && (
							<div className="flex items-center justify-center py-3">
								<Loader2 className="size-5 animate-spin text-zinc-500" />
							</div>
						)}
					</div>
				)}
			</div>

			<Dialog.Root
				open={isDialogOpen}
				onOpenChange={(open) => {
					if (!open) {
						setGeneratedHandlerCode(null);
					}
				}}
			>
				<Dialog.Portal>
					<Dialog.Overlay className="fixed inset-0 z-40 bg-black/60" />

					<Dialog.Content className="fixed left-1/2 top-1/2 z-50 max-h-[85vh] w-[90vw] max-w-3xl -translate-x-1/2 -translate-y-1/2 rounded-lg border border-zinc-800 bg-zinc-900 p-4 shadow-xl">
						<div className="mb-4 flex items-center justify-between gap-4">
							<Dialog.Title className="text-base font-semibold text-zinc-100">
								Handler TypeScript gerado
							</Dialog.Title>

							<Dialog.Close asChild>
								<button
									type="button"
									aria-label="Fechar"
									className="rounded-md p-1 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-100"
								>
									<X className="size-5" />
								</button>
							</Dialog.Close>
						</div>

						<Dialog.Description className="sr-only">
							Código TypeScript gerado com base nos webhooks selecionados.
						</Dialog.Description>

						<div className="max-h-[70vh] overflow-auto">
							{generatedHandlerCode && (
								<CodeBlock language="typescript" code={generatedHandlerCode} />
							)}
						</div>
					</Dialog.Content>
				</Dialog.Portal>
			</Dialog.Root>
		</>
	);
}
