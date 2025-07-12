import { useState, useEffect } from "react";
import { Bell, ChevronDown, ChevronUp, MailOpen, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { notificationService } from "@/services/notification-service";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

export function NotificationsDropdown() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState<string | null>(null);
  const [itemTypeFilter, setItemTypeFilter] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [markingReadId, setMarkingReadId] = useState<string | null>(null);
  const [markingAll, setMarkingAll] = useState(false);

  useEffect(() => {
    if (!open) return;
    async function fetchNotifications() {
      setLoading(true);
      setError("");
      try {
        const params: any = {};
        if (typeFilter) params.type = typeFilter;
        if (itemTypeFilter) params.itemType = itemTypeFilter;
        const response = await notificationService.getAdminNotifications(params);
        setNotifications(response.data);
      } catch (err: any) {
        setError(err?.message || "Failed to fetch notifications");
      } finally {
        setLoading(false);
      }
    }
    fetchNotifications();
  }, [open, typeFilter, itemTypeFilter]);

  const filtered = notifications.filter((n: any) => {
    if (filter === "all") return true;
    if (filter === "read") return n.isRead;
    if (filter === "unread") return !n.isRead;
    return true;
  });

  const handleExpand = async (notification: any) => {
    const id = notification._id;
    setExpanded(expanded === id ? null : id);
    if (!notification.isRead && expanded !== id) {
      setMarkingReadId(id);
      try {
        await notificationService.markAsRead(id);
        setNotifications((prev: any) =>
          prev.map((n: any) =>
            n._id === id ? { ...n, isRead: true } : n
          )
        );
      } catch (err) {
        // Optionally handle error
      } finally {
        setMarkingReadId(null);
      }
    }
  };

  const handleMarkAllAsRead = async () => {
    setMarkingAll(true);
    try {
      await notificationService.markAllAsRead();
      setNotifications((prev: any) => prev.map((n: any) => ({ ...n, isRead: true })));
    } catch (err) {
      // Optionally handle error
    } finally {
      setMarkingAll(false);
    }
  };

  return (
    <>
      <Button
        variant="outline"
        size="icon"
        className="shrink-0 rounded-full relative"
        onClick={() => setOpen(true)}
        aria-label="Notifications"
      >
        <Bell className="h-5 w-5" />
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl w-full p-0 bg-background backdrop-blur-md">
          <DialogHeader className="px-4 pt-4">
            <DialogTitle className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100">Admin Notifications</DialogTitle>
          </DialogHeader>
          <div className="px-4 pb-4 pt-2 flex flex-col gap-3">
            <div className="flex flex-wrap gap-2 mb-2">
              <Button onClick={() => setFilter("all")} variant={filter === "all" ? "default" : "outline"} className="flex-1 min-w-[80px]">All</Button>
              <Button onClick={() => setFilter("unread")} variant={filter === "unread" ? "default" : "outline"} className="flex-1 min-w-[80px]">Unread</Button>
              <Button onClick={() => setFilter("read")} variant={filter === "read" ? "default" : "outline"} className="flex-1 min-w-[80px]">Read</Button>
            </div>
            <div className="flex gap-2 mb-2">
              <Select value={typeFilter || "all"} onValueChange={val => setTypeFilter(val === "all" ? null : val)}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="message">Message</SelectItem>
                  <SelectItem value="booking">Booking</SelectItem>
                </SelectContent>
              </Select>
              <Select value={itemTypeFilter || "all"} onValueChange={val => setItemTypeFilter(val === "all" ? null : val)}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Item Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Items</SelectItem>
                  <SelectItem value="Property">Property</SelectItem>
                  <SelectItem value="Machinery">Machinery</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-end mb-2">
              <Button
                onClick={handleMarkAllAsRead}
                disabled={markingAll || filtered.length === 0 || filtered.every((n: any) => n.isRead)}
                variant="secondary"
                className="text-xs"
              >
                {markingAll ? "Marking..." : "Mark all as read"}
              </Button>
            </div>
            {loading ? (
              <div className="flex justify-center items-center h-40 text-lg text-gray-500 dark:text-gray-400">Loading...</div>
            ) : error ? (
              <div className="text-red-600 dark:text-red-400 text-center">{error}</div>
            ) : filtered.length === 0 ? (
              <div className="text-center text-gray-500 dark:text-gray-400 py-10">No notifications found.</div>
            ) : (
              <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
                {filtered.map((n: any) => (
                  <div
                    key={n._id}
                    className={`rounded-xl shadow-sm border transition-colors px-3 py-3 sm:px-5 sm:py-4 flex flex-col gap-2 bg-white dark:bg-gray-900/80 ${!n.isRead ? "border-primary-yellow bg-yellow-50 dark:bg-yellow-900/30" : "border-gray-200 dark:border-gray-700"}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {n.isRead ? (
                          <MailOpen className="h-5 w-5 text-gray-400 dark:text-gray-500" />
                        ) : (
                          <Mail className="h-5 w-5 text-primary-yellow" />
                        )}
                        <span className={`font-semibold truncate max-w-[120px] sm:max-w-xs ${!n.isRead ? "text-primary-yellow" : "text-gray-900 dark:text-gray-100"}`}>{n.title}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500 dark:text-gray-400 hidden sm:inline">{new Date(n.createdAt).toLocaleString()}</span>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8"
                          onClick={() => handleExpand(n)}
                          aria-label={expanded === n._id ? "Hide details" : "Show details"}
                          disabled={markingReadId === n._id}
                        >
                          {expanded === n._id ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                        </Button>
                      </div>
                    </div>
                    <span className="text-xs text-gray-500 dark:text-gray-400 sm:hidden block pl-7">{new Date(n.createdAt).toLocaleString()}</span>
                    {expanded === n._id && (
                      <div className="mt-2 border-t pt-3 border-dashed border-gray-200 dark:border-gray-700 text-sm text-gray-800 dark:text-gray-200">
                        <div className="mb-2 whitespace-pre-line">{n.message}</div>
                        {n.type === "message" && n.itemType === "Property" && (
                          <div className="bg-gray-50 dark:bg-gray-800 rounded p-2 mb-1">
                            <div className="font-medium">Property: <span className="font-normal">{n.item?.name}</span></div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">From: {n.user?.fullName} ({n.user?.email})</div>
                          </div>
                        )}
                        {n.type === "message" && n.itemType === "Machinery" && (
                          <div className="bg-gray-50 dark:bg-gray-800 rounded p-2 mb-1">
                            <div className="font-medium">Machinery: <span className="font-normal">{n.item?.name}</span></div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">From: {n.user?.fullName} ({n.user?.email})</div>
                          </div>
                        )}
                        {n.type === "booking" && (
                          <div className="bg-gray-50 dark:bg-gray-800 rounded p-2 mb-1">
                            <div className="font-medium">Booking Info:</div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">{n.message}</div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
} 