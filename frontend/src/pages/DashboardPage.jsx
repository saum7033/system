import React, { useState, useEffect } from 'react';
import SectionCard from '../components/SectionCard';
import { orderItemsApi, orderSummariesApi } from '../api';
import { Package, DollarSign, FileText, TrendingUp } from 'lucide-react';

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalItems: 0,
    totalValue: 0,
    pendingOrders: 0
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [topDealers, setTopDealers] = useState([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [itemsRes, summariesRes] = await Promise.all([
        orderItemsApi.getAll(),
        orderSummariesApi.getAll()
      ]);

      const items = itemsRes || [];
      const summaries = summariesRes || [];

      // Calculate stats
      const totalOrders = new Set(items.map(i => i.orderNumber)).size;
      const totalItems = items.length;
      const totalValue = items.reduce((sum, i) => {
        const val = parseFloat(i.value) || 0;
        return sum + val;
      }, 0);
      const pendingOrders = items.filter(i => i.status?.toLowerCase() === 'pending').length;

      // Recent orders (last 5)
      const recent = [...items].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);

      // Top dealers by value
      const dealerMap = {};
      items.forEach(i => {
        const dealer = i.dealer || 'Unknown';
        const val = parseFloat(i.value) || 0;
        dealerMap[dealer] = (dealerMap[dealer] || 0) + val;
      });
      const topDealersList = Object.entries(dealerMap)
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value)
        .slice(0, 5);

      setStats({
        totalOrders,
        totalItems,
        totalValue,
        pendingOrders
      });
      setRecentOrders(recent);
      setTopDealers(topDealersList);
    } catch (e) {
      console.error('Failed to load dashboard data:', e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: 24, textAlign: 'center', color: '#6ee7b7' }}>
        Loading dashboard...
      </div>
    );
  }

  const StatCard = ({ title, value, icon: Icon, color }) => (
    <div style={{
      background: 'rgba(13, 31, 24, 0.5)',
      border: '1px solid #1e3a2a',
      borderRadius: 12,
      padding: 20,
      display: 'flex',
      alignItems: 'center',
      gap: 16
    }}>
      <div style={{
        background: color,
        padding: 12,
        borderRadius: 10,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <Icon size={24} color="#0d2318" />
      </div>
      <div>
        <div style={{ color: '#6ee7b7', fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
          {title}
        </div>
        <div style={{ color: '#d1fae5', fontSize: 24, fontWeight: 700 }}>
          {typeof value === 'number' && title.includes('Value') ? `₹${value.toLocaleString()}` : value}
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ padding: 24 }}>
      <SectionCard title="Dashboard Overview">
        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: 16,
          marginBottom: 24
        }}>
          <StatCard
            title="Total Orders"
            value={stats.totalOrders}
            icon={Package}
            color="#22c55e"
          />
          <StatCard
            title="Total Items"
            value={stats.totalItems}
            icon={FileText}
            color="#3b82f6"
          />
          <StatCard
            title="Total Value"
            value={stats.totalValue}
            icon={DollarSign}
            color="#eab308"
          />
          <StatCard
            title="Pending Orders"
            value={stats.pendingOrders}
            icon={TrendingUp}
            color="#ef4444"
          />
        </div>

        {/* Two Column Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: 16
        }}>
          {/* Recent Orders */}
          <div style={{
            background: 'rgba(13, 31, 24, 0.3)',
            border: '1px solid #1e3a2a',
            borderRadius: 12,
            padding: 16
          }}>
            <h3 style={{ color: '#6ee7b7', fontSize: 14, fontWeight: 700, marginBottom: 16 }}>
              Recent Orders
            </h3>
            {recentOrders.length === 0 ? (
              <div style={{ color: '#2d4a3a', fontSize: 12, textAlign: 'center', padding: 20 }}>
                No recent orders
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {recentOrders.map((order, i) => (
                  <div
                    key={order.id || i}
                    style={{
                      background: i % 2 === 0 ? 'rgba(9, 22, 17, 0.5)' : 'rgba(6, 15, 10, 0.4)',
                      padding: 12,
                      borderRadius: 8,
                      border: '1px solid #0d2318'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ color: '#d1fae5', fontSize: 12, fontWeight: 700 }}>
                        {order.orderNumber}
                      </span>
                      <span style={{ color: '#6ee7b7', fontSize: 10 }}>
                        {order.partNo}
                      </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#4b5563', fontSize: 11 }}>
                        {order.dealer || 'Unknown'}
                      </span>
                      <span style={{ color: '#6ee7b7', fontSize: 11, fontWeight: 700 }}>
                        ₹{order.value || '0'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Top Dealers */}
          <div style={{
            background: 'rgba(13, 31, 24, 0.3)',
            border: '1px solid #1e3a2a',
            borderRadius: 12,
            padding: 16
          }}>
            <h3 style={{ color: '#6ee7b7', fontSize: 14, fontWeight: 700, marginBottom: 16 }}>
              Top Dealers by Value
            </h3>
            {topDealers.length === 0 ? (
              <div style={{ color: '#2d4a3a', fontSize: 12, textAlign: 'center', padding: 20 }}>
                No dealer data
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {topDealers.map((dealer, i) => (
                  <div
                    key={i}
                    style={{
                      background: i % 2 === 0 ? 'rgba(9, 22, 17, 0.5)' : 'rgba(6, 15, 10, 0.4)',
                      padding: 12,
                      borderRadius: 8,
                      border: '1px solid #0d2318',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}
                  >
                    <span style={{ color: '#d1fae5', fontSize: 12, fontWeight: 700 }}>
                      {dealer.name}
                    </span>
                    <span style={{ color: '#6ee7b7', fontSize: 12, fontWeight: 700 }}>
                      ₹{dealer.value.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </SectionCard>
    </div>
  );
}