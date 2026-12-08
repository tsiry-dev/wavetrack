
import CardPrimary from '@/components/ui/card-primary'
import { Mail, Phone, UserRound, Eye, Trash2, MoreHorizontal } from 'lucide-react'
import { Formateur } from '../types/formateur'
import { Button } from '@/components/ui/button'
import { router } from '@inertiajs/react'
import { route } from 'ziggy-js'
import { AlertDialog } from 'radix-ui'
import ConfirmDialog from '@/components/ui/confirm-dialod'
import Modal from '@/components/ui/modal'
import FormateurDetail from './formateur-detail'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'


type FormateurItemProps = {
    formateur: Formateur;
}

export default function FormateurItem({ formateur }: FormateurItemProps) {

    const handleDelete = () => {
        router.delete(route('formateurs.destroy', formateur.id))
    }

    return (
        <CardPrimary>
            {/* En-tête */}
            <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <UserRound className="size-5" />    
                    </div>

                    <div>
                        <h3 className="leading-tight font-semibold">
                            {formateur.firstname} {formateur.lastname}
                        </h3>

                        <p className="mt-1 text-sm text-muted-foreground">
                            Formateur
                        </p>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                    <Modal
                        triggerLabel=""
                        title=""
                        description="Informations du formateur."
                        size="xl"
                        icon={<Eye className="size-4" />}
                        variant='ghost'
                    >
                        <FormateurDetail formateur={formateur} />
                    </Modal>

                    <ConfirmDialog
                        title="Supprimer ce formateur ?"
                        description={
                            <>
                                Voulez-vous vraiment supprimer le formateur{' '}
                                <strong>
                                    {formateur.firstname} {formateur.lastname}
                                </strong>
                                ? Cette action est irréversible.
                            </>
                        }
                        confirmText="Supprimer"
                        onConfirm={handleDelete}
                        trigger={
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                                title="Supprimer le formateur"
                            >
                                <Trash2 className="size-4" />
                            </Button>
                        }
                    />
</div>

            </div>

            {/* Informations */}
            <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                    <Mail className="size-4 shrink-0" />
                    <span className="truncate">{formateur.email}</span>
                </div>

                <div className="flex items-center gap-2 text-muted-foreground">
                    <Phone className="size-4 shrink-0" />
                    <span>{formateur.phone || 'Non renseigné'}</span>
                </div>
            </div>
        </CardPrimary>
    )
}
