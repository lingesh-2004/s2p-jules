
interface NotificationCardProps {
  message: string;
  date: string;
  type: "info" | "success" | "warning" | "error";
}

const NotificationCard = ({ message, date, type }: NotificationCardProps) => {
  const getTypeStyles = (type: string) => {
    switch (type) {
      case 'success':
        return 'border-l-green-500 bg-green-50';
      case 'warning':
        return 'border-l-yellow-500 bg-yellow-50';
      case 'error':
        return 'border-l-red-500 bg-red-50';
      default:
        return 'border-l-s2p-primary bg-s2p-pale';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'success':
        return '✅';
      case 'warning':
        return '⚠️';
      case 'error':
        return '❌';
      default:
        return '📢';
    }
  };

  return (
    <div className={`p-4 rounded-xl shadow-lg border-l-4 ${getTypeStyles(type)} hover-lift`}>
      <div className="flex items-start space-x-3">
        <span className="text-xl">{getTypeIcon(type)}</span>
        <div className="flex-1">
          <p className="text-gray-800 leading-relaxed mb-2">{message}</p>
          <p className="text-sm text-gray-500">{date}</p>
        </div>
      </div>
    </div>
  );
};

export default NotificationCard;
