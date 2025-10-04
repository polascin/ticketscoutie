
-- Insert sample price tracking data for platforms
INSERT INTO price_tracking (match_id, platform_name, price, currency, ticket_type, availability_status, last_checked_at) VALUES
(1, 'Official Club Store', 45.00, 'GBP', 'Standard', 'Available', datetime('now')),
(1, 'Ticketmaster UK', 52.00, 'GBP', 'Standard', 'Available', datetime('now')),
(1, 'StubHub UK', 89.00, 'GBP', 'Resale', 'Limited', datetime('now')),
(1, 'SeatGeek', 67.00, 'GBP', 'Standard', 'Available', datetime('now')),
(1, 'Vivid Seats', 75.00, 'GBP', 'Premium', 'Available', datetime('now')),
(1, 'Viagogo', 95.00, 'GBP', 'Resale', 'Limited', datetime('now')),
(1, 'GetMeIn', 58.00, 'GBP', 'Standard', 'Available', datetime('now')),
(1, 'Wowcher', 35.00, 'GBP', 'Deal', 'Limited', datetime('now'));
