import React, { useState } from 'react';
import {
  Modal,
  Box,
  Typography,
  TextField,
  Button,
  IconButton,
  Tabs,
  Tab,
  Checkbox,
  FormControlLabel,
  Link
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import './loginmodal.css';
// // firebase 
// import { FirebaseError } from 'firebase/app';
// import { app } from './FireBase';
// import { getDatabase, set, ref, push } from './FireBase/database';


//firebase
// const db = getDatabase(app);



const LoginModal = ({ open, onClose }) => {
  const [tab, setTab] = useState(0);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [mobile, setMobile] = useState('');
  const [error, setError] = useState('');
//firebase
 
// const saveData = async () => {
//   const newDocRef = push(ref(db,"LUMEI/myFirstProject"))
//    set(newDocRef,{
//       username:username,
//       password:password,   
//       mobile:mobile,
//   })
//  }

  const handleLogin = () => {
    if ((username && password) || mobile) {
      localStorage.setItem('isLoggedIn', 'true');
      onClose();
    } else {
      setError('Please fill in all required fields.');
    }
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box className="login-modal">
        {/* Close Button */}
        <IconButton className="close-btn" onClick={onClose}>
          <CloseIcon />
        </IconButton>

        {/* Title */}
        <Typography variant="h5" className="modal-title">
          Welcome Back
        </Typography>
        <Typography variant="body2" className="subtitle">
          Sign in to continue to your account
        </Typography>

        {/* Tabs */}
        <Tabs value={tab} onChange={(e, newVal) => setTab(newVal)} centered>
          <Tab label="Login with Email" />
          <Tab label="Login with Mobile" />
        </Tabs>

        {/* Error Message */}
        {error && <Typography className="error-text">{error}</Typography>}

        {/* Email Login */}
        {tab === 0 ? (
          <>
            <TextField
            name="username"
              fullWidth
              label="Username or Email"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              margin="normal"
              variant="outlined"
            />
            <TextField
            password="password"
              fullWidth
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              margin="normal"
              variant="outlined"
            />
            <FormControlLabel control={<Checkbox />} label="Remember Me" />
            <Box className="links">
              <Link href="#">Forgot Password?</Link>
            </Box>
          </>
        ) : (
          <TextField
            mobile="mobile"

            fullWidth
            label="Mobile Number"
            type="tel"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            margin="normal"
            variant="outlined"
          />
        )}

        {/* Login Button */}
        <Button
          variant="contained"
          fullWidth
          className="login-btn"
          onClick={handleLogin}
        >
          Continue
        </Button>

        {/* Social Login Buttons */}
        <Box sx={{ mt: 3 }}>
          <Button
            variant="outlined"
            fullWidth
            startIcon={
              <img
                src="https://www.svgrepo.com/show/355037/google.svg"
                alt="Google"
                style={{ width: 20, height: 20 }}
              />
            }
            sx={{
              mb: 1.5,
              borderColor: '#ccc',
              color: '#555',
              textTransform: 'none',
              fontWeight: 500,
              '&:hover': { borderColor: '#aaa', backgroundColor: '#f9f9f9' }
            }}
          >
            Continue with Google
          </Button>

          <Button
            variant="outlined"
            fullWidth
            startIcon={
              <img
                src="https://www.svgrepo.com/show/452196/facebook-1.svg"
                alt="Facebook"
                style={{ width: 20, height: 20 }}
              />
            }
            sx={{
              borderColor: '#ccc',
              color: '#555',
              textTransform: 'none',
              fontWeight: 500,
              '&:hover': { borderColor: '#aaa', backgroundColor: '#f9f9f9' }
            }}
          >
            Continue with Facebook
          </Button>
        </Box>

        {/* Create Account */}
        <Typography className="create-account">
          Don’t have an account? <Link href="#">Sign Up</Link>
        </Typography>
      </Box>
    </Modal>
  );
};

export default LoginModal;
