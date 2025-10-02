import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { useDropzone } from "react-dropzone";
import "./Scan.css";

function Scan() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [cameraMode, setCameraMode] = useState(false);
  const [cameraReady, setCameraReady] = useState(false);
  const [stream, setStream] = useState(null);
  const [debugInfo, setDebugInfo] = useState('');
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  // Handle file drop and selection
  const onDrop = (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResult(null);
      setError(null);
    } else {
      setError('Please select a valid image file');
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.bmp', '.webp']
    },
    multiple: false
  });

  // Camera functions
  const startCamera = async () => {
    console.log('Starting camera...');
    setError(null);
    setCameraReady(false);
    setDebugInfo('Initializing camera...');
    
    // Check if getUserMedia is supported
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setError('Camera is not supported in this browser. Please use Chrome, Firefox, or Safari.');
      setDebugInfo('getUserMedia not supported');
      return;
    }
    
    setDebugInfo('Camera API supported, requesting permissions...');

    try {
      console.log('Requesting camera permissions...');
      
      // Try with different constraints if the first one fails
      let mediaStream;
      const constraints = [
        { 
          video: { 
            width: { ideal: 640 }, 
            height: { ideal: 480 },
            facingMode: 'user'
          } 
        },
        { 
          video: { 
            width: { ideal: 320 }, 
            height: { ideal: 240 }
          } 
        },
        { video: true } // Fallback with basic constraints
      ];
      
      for (const constraint of constraints) {
        try {
          console.log('Trying constraint:', constraint);
          setDebugInfo(`Trying camera constraint: ${JSON.stringify(constraint)}`);
          mediaStream = await navigator.mediaDevices.getUserMedia(constraint);
          console.log('Camera stream obtained successfully');
          setDebugInfo('Camera stream obtained, setting up video...');
          break;
        } catch (err) {
          console.log('Constraint failed:', err.message);
          if (constraint === constraints[constraints.length - 1]) {
            throw err; // Re-throw if it's the last constraint
          }
        }
      }
      
      setStream(mediaStream);
      setCameraMode(true);
      setDebugInfo('Camera stream obtained, setting up video...');
      
      // Use setTimeout to ensure the video ref is ready
      setTimeout(async () => {
        if (videoRef.current && mediaStream) {
          // console.log('Setting video source...'); // Debug logging
          
          try {
            // Set the stream
            videoRef.current.srcObject = mediaStream;
            
            // Video source set successfully
            
            // Set up event listeners
            videoRef.current.addEventListener('loadedmetadata', () => {
              setCameraReady(true);
              if (process.env.NODE_ENV === 'development') {
                console.log('✅ Video ready:', videoRef.current.videoWidth, 'x', videoRef.current.videoHeight);
                setDebugInfo(`Video ready: ${videoRef.current.videoWidth}x${videoRef.current.videoHeight}`);
              }
            });
            
            videoRef.current.addEventListener('error', (err) => {
              console.error('❌ Video element error:', err);
              setError('Failed to display camera stream.');
              setDebugInfo(`Video error: ${err.message || 'Unknown error'}`);
            });
            
            videoRef.current.addEventListener('loadstart', () => {
              if (process.env.NODE_ENV === 'development') {
                setDebugInfo('Video: Loading started');
              }
            });
            
            // Try to play the video
            try {
              await videoRef.current.play();
            } catch (playError) {
              // Autoplay prevention is normal and expected
              if (process.env.NODE_ENV === 'development') {
                setDebugInfo('Video: Autoplay prevented (normal)');
              }
            }
            
            // Fallback check to ensure camera is ready
            setTimeout(() => {
              if (videoRef.current && videoRef.current.videoWidth > 0 && !cameraReady) {
                setCameraReady(true);
                if (process.env.NODE_ENV === 'development') {
                  setDebugInfo(`Fallback check: ${videoRef.current.videoWidth}x${videoRef.current.videoHeight}`);
                }
              }
            }, 2000);
            
          } catch (error) {
            console.error('❌ Error setting up video:', error);
            setError(`Failed to set up video: ${error.message}`);
            setDebugInfo(`Setup error: ${error.message}`);
          }
        } else {
          console.error('❌ Video ref or media stream not available');
          setError('Video element or media stream not available');
        }
      }, 100); // Small delay to ensure React ref is ready
      
    } catch (err) {
      console.error('Camera error details:', err);
      let errorMessage = 'Could not access camera. ';
      
      if (err.name === 'NotAllowedError') {
        errorMessage += 'Please allow camera permissions in your browser and try again.';
      } else if (err.name === 'NotFoundError') {
        errorMessage += 'No camera found on this device.';
      } else if (err.name === 'NotReadableError') {
        errorMessage += 'Camera is being used by another application.';
      } else if (err.name === 'OverconstrainedError') {
        errorMessage += 'Camera constraints not supported. Try a different resolution.';
      } else if (err.name === 'SecurityError') {
        errorMessage += 'Camera access blocked due to security settings.';
      } else {
        errorMessage += `Error: ${err.message || 'Unknown error occurred'}`;
      }
      
      setError(errorMessage);
      setCameraMode(false);
      setCameraReady(false);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setCameraMode(false);
    setCameraReady(false);
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      const video = videoRef.current;
      
      // Check if video is ready
      if (video.videoWidth === 0 || video.videoHeight === 0) {
        setError('Camera not ready. Please wait a moment and try again.');
        return;
      }
      
      const context = canvas.getContext('2d');
      
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      context.drawImage(video, 0, 0);
      
      // Use a more reliable method to get the image data
      try {
        canvas.toBlob((blob) => {
          if (blob) {
            const file = new File([blob], 'camera-capture.jpg', { type: 'image/jpeg' });
            setSelectedImage(file);
            setPreviewUrl(URL.createObjectURL(blob));
            setResult(null);
            setError(null);
            stopCamera();
          } else {
            // Fallback method using dataURL
            const dataURL = canvas.toDataURL('image/jpeg', 0.8);
            fetch(dataURL)
              .then(res => res.blob())
              .then(blob => {
                const file = new File([blob], 'camera-capture.jpg', { type: 'image/jpeg' });
                setSelectedImage(file);
                setPreviewUrl(URL.createObjectURL(blob));
                setResult(null);
                setError(null);
                stopCamera();
              })
              .catch(err => {
                console.error('Error creating blob from canvas:', err);
                setError('Failed to capture photo. Please try again.');
              });
          }
        }, 'image/jpeg', 0.8);
      } catch (err) {
        console.error('Error capturing photo:', err);
        setError('Failed to capture photo. Please try again.');
      }
    } else {
      setError('Camera not available or not ready.');
    }
  };

  // Screenshot capture using screen capture API
  const captureScreenshot = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getDisplayMedia({ 
        video: { mediaSource: 'screen' } 
      });
      
      const video = document.createElement('video');
      video.srcObject = mediaStream;
      video.play();
      
      video.addEventListener('loadedmetadata', () => {
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        
        const context = canvas.getContext('2d');
        context.drawImage(video, 0, 0);
        
        canvas.toBlob((blob) => {
          if (blob) {
            const file = new File([blob], 'screenshot.png', { type: 'image/png' });
            setSelectedImage(file);
            setPreviewUrl(URL.createObjectURL(blob));
            setResult(null);
            setError(null);
          } else {
            // Fallback method using dataURL
            const dataURL = canvas.toDataURL('image/png');
            fetch(dataURL)
              .then(res => res.blob())
              .then(blob => {
                const file = new File([blob], 'screenshot.png', { type: 'image/png' });
                setSelectedImage(file);
                setPreviewUrl(URL.createObjectURL(blob));
                setResult(null);
                setError(null);
              })
              .catch(err => {
                console.error('Error creating blob from canvas:', err);
                setError('Failed to capture screenshot. Please try again.');
              });
          }
        }, 'image/png');
        
        // Stop the screen capture stream
        mediaStream.getTracks().forEach(track => track.stop());
      });
      
      video.addEventListener('error', (err) => {
        console.error('Video error:', err);
        setError('Failed to capture screenshot. Please try again.');
        mediaStream.getTracks().forEach(track => track.stop());
      });
      
    } catch (err) {
      setError('Could not capture screenshot. Please check permissions.');
      console.error('Screenshot error:', err);
    }
  };

  // Process image for emotion detection
  const processImage = async () => {
    if (!selectedImage) {
      setError('Please select or capture an image first');
      return;
    }

    setIsProcessing(true);
    setError(null);

    const formData = new FormData();
    formData.append('file', selectedImage);

    try {
      // Adjust the URL based on your ML backend port
      const response = await axios.post('http://localhost:8000/scan', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        responseType: 'blob' // Since the backend returns an image
      });

      // Create URL for the processed image
      const processedImageUrl = URL.createObjectURL(response.data);
      setResult({ processedImage: processedImageUrl });
      
    } catch (err) {
      console.error('Processing error:', err);
      setError('Failed to process image. Please ensure the ML backend is running on port 8000.');
    } finally {
      setIsProcessing(false);
    }
  };

  // Check camera permissions
  const checkCameraPermission = async () => {
    try {
      if (navigator.permissions) {
        const permission = await navigator.permissions.query({ name: 'camera' });
        setDebugInfo(`Camera permission: ${permission.state}`);
        console.log('Camera permission state:', permission.state);
      } else {
        setDebugInfo('Permissions API not supported, trying direct access...');
        // Try to access camera directly to check permission
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        stream.getTracks().forEach(track => track.stop());
        setDebugInfo('Camera permission: granted (direct test successful)');
      }
    } catch (err) {
      setDebugInfo(`Camera permission error: ${err.name} - ${err.message}`);
      console.error('Permission check error:', err);
    }
  };
  
  // List available cameras
  const listCameras = async () => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const cameras = devices.filter(device => device.kind === 'videoinput');
      const cameraInfo = cameras.map((camera, index) => 
        `Camera ${index + 1}: ${camera.label || 'Unknown'} (ID: ${camera.deviceId.substring(0, 8)}...)`
      ).join('\n');
      
      if (cameras.length === 0) {
        setDebugInfo('No cameras found on this device');
      } else {
        setDebugInfo(`Found ${cameras.length} camera(s):\n${cameraInfo}`);
      }
      console.log('Available cameras:', cameras);
    } catch (err) {
      setDebugInfo(`Error listing cameras: ${err.message}`);
      console.error('Error listing cameras:', err);
    }
  };

  // Clear all data
  const clearAll = () => {
    setSelectedImage(null);
    setPreviewUrl(null);
    setResult(null);
    setError(null);
    setDebugInfo('');
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    stopCamera();
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
      if (result?.processedImage) {
        URL.revokeObjectURL(result.processedImage);
      }
      stopCamera();
    };
  }, []);

  return (
    <div className="scan-container">
      <div className="scan-card">
        <h2>🎭 Emotion Recognition Scanner</h2>
        <p className="scan-subtitle">Upload an image, use camera, or take a screenshot to detect emotions</p>

        {/* Debug Info - Only show in development */}
        {process.env.NODE_ENV === 'development' && debugInfo && (
          <div className="debug-info">
            <strong>Debug:</strong> {debugInfo}
          </div>
        )}

        {/* Action Buttons */}
        <div className="scan-actions">
          <button 
            className="action-btn camera-btn" 
            onClick={cameraMode ? stopCamera : startCamera}
          >
            📷 {cameraMode ? 'Stop Camera' : 'Use Camera'}
          </button>
          <button className="action-btn screenshot-btn" onClick={captureScreenshot}>
            🖥️ Screenshot
          </button>
          <button className="action-btn clear-btn" onClick={clearAll}>
            🗑️ Clear All
          </button>
        </div>

        {/* Camera View */}
        {cameraMode && (
          <div className="camera-section">
            <div className="camera-container">
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                muted
                controls={false}
                className="camera-preview"
                style={{ 
                  width: '100%', 
                  maxWidth: '640px', 
                  height: 'auto',
                  backgroundColor: '#000',
                  minHeight: '200px'
                }}
              />
              {!cameraReady && (
                <div className="camera-overlay">
                  <div className="camera-loading">
                    🔄 Loading camera...
                  </div>
                  <div className="camera-status">
                    Initializing video stream...
                  </div>
                </div>
              )}
            </div>
            <div className="camera-info">
              <span className="camera-indicator">
                {stream ? '🟢' : '🔴'} Stream: {stream ? 'Connected' : 'Disconnected'}
              </span>
              <span className="camera-indicator">
                {cameraReady ? '🟢' : '🟡'} Status: {cameraReady ? 'Ready' : 'Loading'}
              </span>
            </div>
            <button 
              className={`capture-btn ${!cameraReady ? 'disabled' : ''}`}
              onClick={capturePhoto}
              disabled={!cameraReady}
            >
              📸 {cameraReady ? 'Capture Photo' : 'Camera Loading...'}
            </button>
            <canvas ref={canvasRef} style={{ display: 'none' }} />
          </div>
        )}

        {/* File Upload Area - Hide when image is selected */}
        {!cameraMode && !previewUrl && (
          <div 
            {...getRootProps()} 
            className={`upload-area ${isDragActive ? 'drag-active' : ''}`}
          >
            <input {...getInputProps()} />
            {isDragActive ? (
              <div className="upload-content">
                <p>🎯 Drop the image here...</p>
              </div>
            ) : (
              <div className="upload-content">
                <div className="upload-icon">📁</div>
                <p>Drag & drop an image here</p>
                <p className="upload-sub">or click to select from your device</p>
                <span className="file-types">Supports: JPG, PNG, GIF, BMP, WebP</span>
              </div>
            )}
          </div>
        )}

        {/* Image Preview */}
        {previewUrl && (
          <div className="preview-section">
            <h3>📸 Selected Image</h3>
            <img src={previewUrl} alt="Selected" className="preview-image" />
            <button 
              className="process-btn" 
              onClick={processImage} 
              disabled={isProcessing}
            >
              {isProcessing ? '🔄 Processing...' : '🧠 Analyze Emotions'}
            </button>
          </div>
        )}

        {/* Results */}
        {result && (
          <div className="results-section">
            <h3>🎭 Emotion Detection Results</h3>
            <img 
              src={result.processedImage} 
              alt="Processed with emotions" 
              className="result-image" 
            />
            <p className="result-info">
              ✅ Emotions detected and highlighted on the image above
            </p>
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="error-message">
            ❌ {error}
          </div>
        )}
      </div>
    </div>
  );
}

export default Scan;
