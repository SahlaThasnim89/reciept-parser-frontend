import { useState,useRef } from 'react'
import heroImg from './assets/hero.png'
import './App.css'
import { FileArrowUp, FileArrowDown} from "@phosphor-icons/react";
import api from './api/axiosInstance'

interface ReceiptData {
  merchant: string;
  date: string;
  total: string;
  items: { name: string; amount: number }[];
}

function App() {
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null); 
  const [receiptData, setReceiptData] = useState<ReceiptData>({
    merchant: '',
    date: '',
    total: '',
    items: []
  });

const handleFileChange = async(event: React.ChangeEvent<HTMLInputElement>) => {
  const selectedFile = event.target.files?.[0];
  if (selectedFile) {
    setFile(selectedFile); // Store the file in state
    console.log("File selected:", selectedFile.name);
    const formData = new FormData();
    formData.append('receipt', selectedFile);
    try {
      const response = await api.post('/upload-receipt', formData);
      // Set the returned LLM data into our form state
      setReceiptData(response.data); 
    } catch (err) {
      console.error("Parsing failed");
    }
  }
};

const formatFileName = (name: string) => {
  if (name.length <= 15) return name;
  const firstPart = name.substring(0, 10);
  const extension = name.slice(-4);
  return `${firstPart}...${extension}`;
};

  const onButtonClick = () => {
    fileInputRef.current?.click();
  };

 const handleUpload = async () => {
  if (!file) return;

  const formData = new FormData();
  formData.append('receipt', file);

  try {
    const result = await api.post('/save-receipt', formData, {
  onUploadProgress: (progressEvent) => {
    const percentCompleted = Math.round(
      (progressEvent.loaded * 100) / (progressEvent.total || 100)
    );
    console.log(`Upload progress: ${percentCompleted}%`);
    // You could set this to a 'progress' state to show a bar in the UI
  },
});
    
    // 'result' is already the JSON data from your backend
    console.log("Success:", result);
    alert("Receipt saved successfully!");
  } catch (err) {
    // The interceptor already logged the error, but we can handle UI feedback here
    console.error("Upload failed");
  }
}; 

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
        </div>
        <div>
          <h1>Upload Your reciept here</h1>
          <p>
            Upload your receipt and save the receipt data with us
          </p>
        </div>
        <input
  type="file"
  ref={fileInputRef}
  onChange={handleFileChange}
  style={{ display: 'none' }}
  accept=".jpg, .jpeg, .png" 
/>
        <button
          type="button"
          className="counter"
          onClick={onButtonClick}
        >
         {file ? formatFileName(file.name) : "Upload Receipt"}
          
          <FileArrowUp size={20} style={{padding:"2px",marginLeft:"2px"}} weight="fill" />
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Your Data</h2>
          <p>Check and verify your receipt data, you can also edit data from here...</p>
          <ul>
            <li>
              <label>Merchant</label>
              <input type="name" name="merchant" id="merchant" />
            </li>
            <li>
              <label>Date</label>
              <input type="date" name="data" id="date" />
            </li>
             <li>
              <label>Total</label>
              <input type="text" name="Total" id="Total" />
            </li>
            <li>
              <label>Items</label>
              {/* {JSON.parse(items).map((item, index) => (
        <li key={index}>
          <span><input>{item.name}</input></span> — <span><input>${item.amount.toFixed(2)}</input></span>
        </li>
      ))} */}
            </li>
            <li>
                      <button
          type="button"
          className="counter"
          onClick={handleUpload}
        >
         Save & Proceed
          
          <FileArrowDown size={20} style={{padding:"2px",marginLeft:"2px"}} weight="fill" />
        </button>
            </li>
          </ul>
        </div>
        {/* <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div> */}
      </section>

      {/* <div className="ticks"></div> */}
      {/* <section id="spacer"></section> */}
    </>
  )
}

export default App
