"use client";

import { ExportRecord } from "@/lib/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import Image from "next/image";
import { format } from "date-fns";
import { History, Copy, Eye } from "lucide-react";

type ExportHistoryManagerProps = {
    history: ExportRecord[];
    onRestore: (record: ExportRecord) => void;
    onDuplicate: (record: ExportRecord) => void;
};

export function ExportHistoryManager({ history, onRestore, onDuplicate }: ExportHistoryManagerProps) {

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <History />
                    Export History
                </CardTitle>
                <CardDescription>
                    Review, restore, or duplicate previous exports from this project.
                </CardDescription>
            </CardHeader>
            <CardContent>
                {history.length === 0 ? (
                     <p className="text-sm text-muted-foreground text-center py-8">No exports for this project yet. Captured images and videos will appear here.</p>
                ) : (
                    <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                        {history.map(record => (
                            <div key={record.id} className="flex items-center gap-4 p-2 border rounded-lg">
                                <Image
                                    src={record.thumbnail}
                                    alt={`V${record.version} Thumbnail`}
                                    width={80}
                                    height={80}
                                    className="rounded-md aspect-square object-cover bg-muted"
                                />
                                <div className="flex-1 text-sm">
                                    <p className="font-bold">Version {record.version}</p>
                                    <p className="text-muted-foreground">{record.type} - {record.aspectRatio}</p>
                                    <p className="text-muted-foreground text-xs">{format(new Date(record.timestamp), 'MMM d, yyyy h:mm a')}</p>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <Button size="sm" variant="outline" onClick={() => onRestore(record)}>
                                        <Eye className="mr-2 h-4 w-4" />
                                        Restore
                                    </Button>
                                    <Button size="sm" variant="secondary" onClick={() => onDuplicate(record)}>
                                        <Copy className="mr-2 h-4 w-4" />
                                        Duplicate
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
