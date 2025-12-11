import { motion } from 'motion/react';
import { ChevronLeft, Package, ChevronRight, Clock, CheckCircle, XCircle } from 'lucide-react';
import { NavigationContextType } from '../App';

interface OrdersHistoryScreenProps {
  navigation: NavigationContextType;
}

const orders = [
  {
    id: 'FRH845923',
    date: 'Today, 11:30 AM',
    status: 'delivered',
    items: 5,
    total: 456,
    image: 'https://images.unsplash.com/photo-1714224247661-ee250f55a842?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBncm9jZXJpZXN8ZW58MXx8fHwxNzY1NDE2NTg2fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 'FRH845822',
    date: 'Yesterday, 3:45 PM',
    status: 'delivered',
    items: 8,
    total: 782,
    image: 'https://images.unsplash.com/photo-1718361085042-5bdc62653bad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcnVpdHMlMjBiYXNrZXQlMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NjU0NzI0MDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 'FRH845721',
    date: 'Dec 9, 5:20 PM',
    status: 'cancelled',
    items: 3,
    total: 245,
    image: 'https://images.unsplash.com/photo-1621458472871-d8b6a409aba1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYWlyeSUyMHByb2R1Y3RzJTIwbWlsa3xlbnwxfHx8fDE3NjU0NzIzODV8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 'FRH845620',
    date: 'Dec 8, 2:15 PM',
    status: 'delivered',
    items: 12,
    total: 1024,
    image: 'https://images.unsplash.com/photo-1606824722920-4c652a70f348?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncm9jZXJ5JTIwcHJvZHVjdHMlMjBzaGVsZnxlbnwxfHx8fDE3NjU0NzI0MDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

export function OrdersHistoryScreen({ navigation }: OrdersHistoryScreenProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle className="w-5 h-5 text-[var(--color-success)]" />;
      case 'cancelled':
        return <XCircle className="w-5 h-5 text-[var(--color-error)]" />;
      default:
        return <Clock className="w-5 h-5 text-[var(--color-warning)]" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'text-[var(--color-success)] bg-[var(--color-success)]/10';
      case 'cancelled':
        return 'text-[var(--color-error)] bg-[var(--color-error)]/10';
      default:
        return 'text-[var(--color-warning)] bg-[var(--color-warning)]/10';
    }
  };

  return (
    <div className="h-screen flex flex-col bg-[var(--color-background)]">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-4 shadow-sm">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigation.goBack()}
            className="w-10 h-10 rounded-full bg-[var(--color-background)] flex items-center justify-center hover:bg-[var(--color-border)] transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-[var(--color-text)]" />
          </button>
          <h2 className="text-[var(--color-text)]">My Orders</h2>
        </div>
      </div>

      {/* Orders List */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="space-y-3">
          {orders.map((order, index) => (
            <motion.button
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => navigation.navigate('order-tracking', { orderId: order.id })}
              className="w-full bg-white rounded-[16px] p-4 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-medium)] transition-all text-left"
            >
              <div className="flex gap-4">
                {/* Image */}
                <img
                  src={order.image}
                  alt={`Order ${order.id}`}
                  className="w-20 h-20 rounded-[12px] object-cover bg-[var(--color-background)] flex-shrink-0"
                />

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="text-[var(--color-text)] mb-1">Order {order.id}</div>
                      <div className="text-[var(--color-text-light)] text-sm">{order.date}</div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-[var(--color-text-light)] flex-shrink-0" />
                  </div>

                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[var(--color-text-light)] text-sm">
                      {order.items} items
                    </span>
                    <span className="text-[var(--color-text-light)]">•</span>
                    <span className="text-[var(--color-text)]">₹{order.total}</span>
                  </div>

                  {/* Status */}
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg ${getStatusColor(order.status)}`}>
                    {getStatusIcon(order.status)}
                    <span className="text-sm capitalize">{order.status}</span>
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Empty State for no orders scenario */}
        {orders.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#14B8A6]/10 to-[#8B5CF6]/10 flex items-center justify-center mb-6">
              <Package className="w-16 h-16 text-[var(--color-primary)]" />
            </div>
            <h3 className="text-[var(--color-text)] mb-3">No Orders Yet</h3>
            <p className="text-[var(--color-text-light)] text-center mb-8">
              You haven't placed any orders yet
            </p>
            <button
              onClick={() => navigation.navigate('home')}
              className="px-8 h-14 rounded-[14px] bg-gradient-to-r from-[#14B8A6] to-[#06B6D4] text-white shadow-lg hover:shadow-xl transition-shadow"
            >
              Start Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
