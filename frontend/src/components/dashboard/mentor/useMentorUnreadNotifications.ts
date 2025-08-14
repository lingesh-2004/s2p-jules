import { useEffect, useState } from "react";
import { useUser } from "@/context/UserContext";

export function useMentorUnreadNotifications() {
	const { user } = useUser();
	const [unreadCount, setUnreadCount] = useState(0);

	useEffect(() => {
		if (!user?.email) return;
		fetch(`/api/notifications/to/${user.email}`)
			.then((res) => (res.ok ? res.json() : []))
			.then((data) => {
				const unread = Array.isArray(data)
					? data.filter((n) => !n.read).length
					: 0;
				setUnreadCount(unread);
			});
	}, [user?.email]);

	return unreadCount;
}
