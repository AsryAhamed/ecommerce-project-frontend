/**
 * Format price to Sri Lankan Rupees
 */
export const formatPrice = (price: number): string => {
  return `Rs. ${price.toLocaleString('en-LK', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

/**
 * Format date to readable string
 */
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * Generate slug from string
 */
export const slugify = (text: string): string => {
  return text
    .toLowerCase()
    .replace(/[^\w ]+/g, '')
    .replace(/ +/g, '-');
};

/**
 * Get WhatsApp link with pre-filled message
 */
export const getWhatsAppLink = (
  phoneNumber: string,
  orderDetails: {
    orderId: string;
    customerName: string;
    total: number;
    items: Array<{ name: string; quantity: number; price: number }>;
  }
): string => {
  const itemsList = orderDetails.items
    .map((item) => `- ${item.name} x${item.quantity} (Rs. ${item.price})`)
    .join('%0A');

  const message = `Hello! I've placed an order on Skye Clothing.%0A%0A*Order ID:* ${orderDetails.orderId}%0A*Customer:* ${orderDetails.customerName}%0A*Total:* Rs. ${orderDetails.total}%0A%0A*Items:*%0A${itemsList}%0A%0APlease confirm my order. Thank you!`;

  // Remove + from phone number and ensure it starts with country code
  const formattedPhone = phoneNumber.replace(/\+/g, '').replace(/^0/, '94');

  return `https://wa.me/${formattedPhone}?text=${message}`;
};

/**
 * Truncate text to specified length
 */
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};