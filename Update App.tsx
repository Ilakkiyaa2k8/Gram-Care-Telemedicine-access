// Add these imports
import DoctorsPage from './pages/DoctorsPage';

// Update Routes
<Routes>
  <Route path="/" element={<LandingPage />} />
  <Route path="/login" element={<LoginPage />} />
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/doctors" element={<DoctorsPage />} />
  <Route path="/booking" element={<BookingPage />} />
  <Route path="*" element={<Navigate to="/" />} />
</Routes>
