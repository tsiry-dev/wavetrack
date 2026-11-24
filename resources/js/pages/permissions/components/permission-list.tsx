import { Badge } from "@/components/ui/badge";
import { Permission } from "../types/permission";

type PermissionListProps = {
    permissions: Permission[];
}

export default function PermissionList({permissions}: PermissionListProps) {
    return <div className="grid grid-cols-6 gap-3">
        {permissions.map((permission: Permission) => (
            <Badge className="text-sm">
                {permission.name}
            </Badge>
        ))}
    </div>
}