import React, { useState, useEffect } from "react";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import { API_URL, TOKEN } from "../services/api";
import "./ReviewPage.css";

function ReviewPage() {
  const [review, setReview] = useState("");
  const [snackbarData, setSnackbarData] = useState(null);
  const [open, setOpen] = useState(false);

  // GET review on page start
  useEffect(() => {
    fetch(API_URL, { headers: { Authorization: `Bearer ${TOKEN}` } })
      .then((res) => res.json())
      .then((data) => {
        if (data.length > 0) {
          setSnackbarData(data[0]);
          setOpen(true);
        }
      });
  }, []);

  // POST review
  const submitReview = async () => {
    if (!review.trim()) return alert("Please type something!");

    const payload = { name: review };

    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    setSnackbarData(data);
    setOpen(true);
    setReview("");
  };

  // DELETE review
  const deleteReview = async () => {
    if (!snackbarData?.id) return;

    await fetch(`${API_URL}/${snackbarData.id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${TOKEN}` },
    });

    setOpen(false);
    setSnackbarData(null);
  };

  return (
    <div className="review-container">
      <h2>Review Page</h2>

      <input
        className="review-input"
        type="text"
        placeholder="Write your review..."
        value={review}
        onChange={(e) => setReview(e.target.value)}
      />

      <button className="review-btn" onClick={submitReview}>
        Submit
      </button>

      <Snackbar
        open={open}
        anchorOrigin={{ vertical: "middle", horizontal: "center" }}
      >
        <Alert
          severity="info"
          variant="filled"
          sx={{ width: "100%", textAlign: "center" }}
          action={
            <Button color="inherit" size="small" onClick={deleteReview}>
              DELETE
            </Button>
          }
        >
          {snackbarData ? snackbarData.name : ""}
        </Alert>
      </Snackbar>
    </div>
  );
}

export default ReviewPage;
