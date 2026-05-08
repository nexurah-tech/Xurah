"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Edit, Trash2, MapPin, Users, Check, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/Dialog";
import { mockTables } from "@/data/analytics";
import { Table } from "@/types";
import { toast } from "@/components/ui/Toaster";
import { cn } from "@/lib/utils";

const locationColors: Record<string, string> = {
  indoor: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  outdoor: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  bar: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  private: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
};

const locationIcons: Record<string, string> = {
  indoor: "🏠",
  outdoor: "🌿",
  bar: "🍸",
  private: "🔒",
};

const emptyTable: Partial<Table> = {
  name: "",
  capacity: 2,
  location: "indoor",
  isAvailable: true,
  description: "",
};

export default function TablesPage() {
  const [tables, setTables] = useState<Table[]>(mockTables);
  const [editTarget, setEditTarget] = useState<Partial<Table> | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Table | null>(null);
  const [isNew, setIsNew] = useState(false);

  const handleSave = () => {
    if (!editTarget?.name || !editTarget.capacity) {
      toast({ title: "Please fill in all required fields", variant: "error" });
      return;
    }
    if (isNew) {
      const newTable: Table = {
        id: `table-${Date.now()}`,
        restaurantId: "rest-001",
        name: editTarget.name!,
        capacity: editTarget.capacity!,
        location: editTarget.location as Table["location"] || "indoor",
        isAvailable: editTarget.isAvailable ?? true,
        description: editTarget.description,
      };
      setTables((prev) => [...prev, newTable]);
      toast({ title: "Table added successfully!", variant: "success" });
    } else {
      setTables((prev) =>
        prev.map((t) => t.id === editTarget.id ? { ...t, ...editTarget } as Table : t)
      );
      toast({ title: "Table updated!", variant: "success" });
    }
    setEditTarget(null);
    setIsNew(false);
  };

  const handleDelete = () => {
    if (deleteTarget) {
      setTables((prev) => prev.filter((t) => t.id !== deleteTarget.id));
      toast({ title: "Table deleted", variant: "warning" });
      setDeleteTarget(null);
    }
  };

  const toggleAvailability = (id: string) => {
    setTables((prev) =>
      prev.map((t) => t.id === id ? { ...t, isAvailable: !t.isAvailable } : t)
    );
  };

  const stats = {
    total: tables.length,
    available: tables.filter((t) => t.isAvailable).length,
    occupied: tables.filter((t) => !t.isAvailable).length,
    capacity: tables.reduce((sum, t) => sum + t.capacity, 0),
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-[hsl(var(--foreground))]">Manage Tables</h2>
          <p className="text-sm text-[hsl(var(--muted-foreground))]">{tables.length} tables configured</p>
        </div>
        <Button
          variant="gold"
          size="sm"
          className="gap-2"
          onClick={() => { setEditTarget(emptyTable); setIsNew(true); }}
        >
          <Plus size={16} /> Add Table
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Tables", value: stats.total, color: "text-[hsl(var(--primary))]" },
          { label: "Available", value: stats.available, color: "text-emerald-600" },
          { label: "Occupied", value: stats.occupied, color: "text-red-500" },
          { label: "Total Capacity", value: stats.capacity, color: "text-blue-600" },
        ].map((s) => (
          <Card key={s.label} padding="md" className="text-center">
            <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-xs text-[hsl(var(--muted-foreground))] mt-0.5">{s.label}</div>
          </Card>
        ))}
      </div>

      {/* Tables Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {tables.map((table, i) => (
          <motion.div
            key={table.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.04 }}
          >
            <Card padding="md" className={cn("relative", !table.isAvailable && "opacity-70")}>
              {/* Availability indicator */}
              <div className={cn(
                "absolute top-3 right-3 h-2.5 w-2.5 rounded-full",
                table.isAvailable ? "bg-emerald-400" : "bg-red-400"
              )} />

              <div className="text-3xl mb-3">{locationIcons[table.location]}</div>
              <h3 className="font-semibold text-[hsl(var(--foreground))] mb-1">{table.name}</h3>

              <div className="flex items-center gap-2 mb-3">
                <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium capitalize", locationColors[table.location])}>
                  {table.location}
                </span>
                <div className="flex items-center gap-1 text-xs text-[hsl(var(--muted-foreground))]">
                  <Users size={11} /> {table.capacity}
                </div>
              </div>

              {table.description && (
                <p className="text-xs text-[hsl(var(--muted-foreground))] mb-3 leading-relaxed">
                  {table.description}
                </p>
              )}

              <div className="flex items-center justify-between pt-2 border-t border-[hsl(var(--border))]">
                <button
                  onClick={() => toggleAvailability(table.id)}
                  className={cn(
                    "text-xs font-medium flex items-center gap-1 transition-colors",
                    table.isAvailable ? "text-emerald-600 hover:text-emerald-700" : "text-red-500 hover:text-red-600"
                  )}
                >
                  {table.isAvailable ? <><Check size={12} /> Available</> : <><X size={12} /> Occupied</>}
                </button>
                <div className="flex gap-1">
                  <button
                    onClick={() => { setEditTarget(table); setIsNew(false); }}
                    className="h-7 w-7 flex items-center justify-center rounded-lg hover:bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors"
                  >
                    <Edit size={13} />
                  </button>
                  <button
                    onClick={() => setDeleteTarget(table)}
                    className="h-7 w-7 flex items-center justify-center rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-[hsl(var(--muted-foreground))] hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}

        {/* Add new table card */}
        <motion.button
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: tables.length * 0.04 }}
          onClick={() => { setEditTarget(emptyTable); setIsNew(true); }}
          className="rounded-2xl border-2 border-dashed border-[hsl(var(--border))] p-6 flex flex-col items-center justify-center gap-3 text-[hsl(var(--muted-foreground))] hover:border-[hsl(var(--primary)/0.4)] hover:text-[hsl(var(--primary))] hover:bg-[hsl(var(--accent)/0.5)] transition-all min-h-[180px]"
        >
          <Plus size={28} />
          <span className="text-sm font-medium">Add New Table</span>
        </motion.button>
      </div>

      {/* Edit / Add Dialog */}
      <Dialog open={!!editTarget} onOpenChange={(open) => !open && (setEditTarget(null), setIsNew(false))}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{isNew ? "Add New Table" : "Edit Table"}</DialogTitle>
            <DialogDescription>Configure table details and seating capacity.</DialogDescription>
          </DialogHeader>
          {editTarget && (
            <div className="space-y-4 mt-2">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-1.5 block">Table Name *</label>
                <input
                  value={editTarget.name || ""}
                  onChange={(e) => setEditTarget((t) => ({ ...t, name: e.target.value }))}
                  placeholder="e.g. Table 5, Terrace A"
                  className="input-base"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-1.5 block">Capacity *</label>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setEditTarget((t) => ({ ...t, capacity: Math.max(1, (t?.capacity || 2) - 1) }))}
                      className="h-9 w-9 flex items-center justify-center rounded-xl border border-[hsl(var(--border))] hover:bg-[hsl(var(--muted))] text-xl font-bold transition-colors"
                    >−</button>
                    <span className="text-lg font-bold text-[hsl(var(--foreground))] w-8 text-center">{editTarget.capacity}</span>
                    <button
                      onClick={() => setEditTarget((t) => ({ ...t, capacity: Math.min(20, (t?.capacity || 2) + 1) }))}
                      className="h-9 w-9 flex items-center justify-center rounded-xl border border-[hsl(var(--border))] hover:bg-[hsl(var(--muted))] text-xl font-bold transition-colors"
                    >+</button>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-1.5 block">Location</label>
                  <select
                    value={editTarget.location || "indoor"}
                    onChange={(e) => setEditTarget((t) => ({ ...t, location: e.target.value as Table["location"] }))}
                    className="input-base appearance-none cursor-pointer"
                  >
                    {["indoor", "outdoor", "bar", "private"].map((l) => (
                      <option key={l} value={l} className="capitalize">{l.charAt(0).toUpperCase() + l.slice(1)}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-1.5 block">Description</label>
                <textarea
                  value={editTarget.description || ""}
                  onChange={(e) => setEditTarget((t) => ({ ...t, description: e.target.value }))}
                  placeholder="Optional description..."
                  rows={2}
                  className="input-base resize-none"
                />
              </div>
              <div className="flex items-center gap-3">
                <label className="relative inline-flex cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editTarget.isAvailable ?? true}
                    onChange={(e) => setEditTarget((t) => ({ ...t, isAvailable: e.target.checked }))}
                    className="sr-only peer"
                  />
                  <div className="w-10 h-5 bg-gray-200 rounded-full peer peer-checked:bg-emerald-500 transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-5 dark:bg-gray-700" />
                </label>
                <span className="text-sm text-[hsl(var(--foreground))]">Available for booking</span>
              </div>
              <div className="flex gap-3 pt-2">
                <Button variant="outline" className="flex-1" onClick={() => (setEditTarget(null), setIsNew(false))}>Cancel</Button>
                <Button variant="gold" className="flex-1" onClick={handleSave}>
                  {isNew ? "Add Table" : "Save Changes"}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirm */}
      <Dialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Table?</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete <strong>{deleteTarget?.name}</strong>? This cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-3 mt-4">
            <Button variant="outline" className="flex-1" onClick={() => setDeleteTarget(null)}>Cancel</Button>
            <Button variant="destructive" className="flex-1" onClick={handleDelete}>Delete Table</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
