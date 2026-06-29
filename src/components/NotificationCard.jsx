import { Card, CardContent, Typography, Chip } from "@mui/material";

export default function NotificationCard({ notification }) {
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h6">
          {notification.type}
        </Typography>

        <Typography variant="body1">
          {notification.message}
        </Typography>

        <Typography
          variant="caption"
          color="text.secondary"
        >
          {notification.timestamp}
        </Typography>

        <br />

        <Chip
          label={notification.read ? "Viewed" : "Unread"}
          color={notification.read ? "success" : "warning"}
          sx={{ mt: 1 }}
        />
      </CardContent>
    </Card>
  );
}