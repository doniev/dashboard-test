import { useDelete } from "@/hooks/react-query/mutations"
import { useModal } from "@/hooks/use-modal"
import { useQueryClient } from "@tanstack/react-query"
import type { ReactNode } from "react"
import { useForm } from "react-hook-form"
import { useTranslation } from "react-i18next"
import { toast } from "sonner"
import ClientTranslate from "../client-translate"
import UncontrolledTextarea from "../form/uncontrolled-textarea"
import { Button } from "../ui/button"
import { DialogFooter, DialogHeader, DialogTitle } from "../ui/dialog"
import Modal from "./modal"

interface IProps {
    path: string
    id: string | number
    name?: ReactNode
    onSuccessAction?: () => void
    modalKey?: string
    refetch?: boolean
    refetchKey?: string
    refetchKeys?: unknown[]
}

type Comment = { change_comment: string }

export default function DeleteWithCommentModal({
    path,
    id,
    name = "",
    onSuccessAction,
    modalKey = "delete",
    refetch = true,
    refetchKey,
    refetchKeys,
}: IProps) {
    const { t } = useTranslation()
    const { closeModal } = useModal(modalKey)
    const queryClient = useQueryClient()
    const form = useForm<Comment>({})

    const { mutate, isPending } = useDelete(
        {
            onSuccess: () => {
                toast.success(t("successDel"), { icon: "✅" })
                if (onSuccessAction) {
                    onSuccessAction()
                }
                if (refetch) {
                    queryClient.refetchQueries({
                        queryKey: refetchKey ? [refetchKey] : [path],
                    })
                }
                if (refetchKeys) {
                    queryClient.refetchQueries({
                        predicate: (q) => {
                            return refetchKeys?.includes(q.queryKey[0])
                        },
                    })
                }
                closeModal()
            },
        },
        {
            data: form.watch(),
        },
    )

    function handleSubmit() {
        mutate(path + `/${id}`)
    }

    return (
        <Modal modalKey={modalKey}>
            <DialogHeader>
                <DialogTitle className="font-normal">
                    <ClientTranslate translationKey="areYouReallydel" /> {name}{" "}
                    <ClientTranslate translationKey="wantDel" />
                </DialogTitle>
            </DialogHeader>
            <form onSubmit={form.handleSubmit(handleSubmit)}>
                <UncontrolledTextarea
                    methods={form}
                    name="change_comment"
                    label={t("comment")}
                    required
                />
                <DialogFooter className="grid grid-cols-2 gap-2 mt-4">
                    <Button
                        variant={"outline"}
                        disabled={isPending}
                        onClick={closeModal}
                    >
                        <ClientTranslate translationKey="toBack" />
                    </Button>
                    <Button
                        variant={"destructive"}
                        isLoading={isPending}
                        type="submit"
                    >
                        <ClientTranslate translationKey="delete" />
                    </Button>
                </DialogFooter>
            </form>
        </Modal>
    )
}
