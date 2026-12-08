import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { TextField, Button, Container, Box, Typography, CircularProgress, Alert } from '@mui/material';
import { DEMO_EMAIL, DEMO_PASSWORD } from '../../demo';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [slow, setSlow] = useState(false);
  const { login } = useAuth();

  // The API runs on Render's free plan, which sleeps when idle. The first request
  // can take up to a minute, so tell the visitor instead of looking frozen.
  useEffect(() => {
    if (!loading) {
      setSlow(false);
      return undefined;
    }
    const timer = setTimeout(() => setSlow(true), 4000);
    return () => clearTimeout(timer);
  }, [loading]);

  const signIn = async (emailValue, passwordValue) => {
    setError('');
    setLoading(true);
    try {
      await login(emailValue, passwordValue);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    signIn(email, password);
  };

  const handleDemo = () => signIn(DEMO_EMAIL, DEMO_PASSWORD);

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 8, p: 4, boxShadow: 3, borderRadius: 2 }}>
        <Typography variant="h4" gutterBottom>Login</Typography>

        {slow && (
          <Alert severity="info" sx={{ mb: 2 }}>
            Waking up the server. The first sign-in can take up to a minute.
          </Alert>
        )}

        {error && (
          <Typography color="error" sx={{ mb: 2 }}>
            {error}
          </Typography>
        )}

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            margin="normal"
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <TextField
            fullWidth
            margin="normal"
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button
            fullWidth
            variant="contained"
            type="submit"
            disabled={loading}
            sx={{ mt: 3 }}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Login'}
          </Button>
          <Button
            fullWidth
            variant="outlined"
            type="button"
            disabled={loading}
            onClick={handleDemo}
            sx={{ mt: 1.5 }}
          >
            Try the demo account
          </Button>
        </form>

        <Typography variant="body2" sx={{ mt: 2, textAlign: 'center' }}>
          Don't have an account?{' '}
          <Link to="/register" style={{ color: 'inherit' }}>Register here</Link>
        </Typography>
      </Box>
    </Container>
  );
}
