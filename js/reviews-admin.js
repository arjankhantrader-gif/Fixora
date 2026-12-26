
const ADMIN_UID = "tk8VAnpdafgKLDtxgo3Jlq6HtZX2";

document.addEventListener("DOMContentLoaded", () => {
  const reviewList = document.getElementById("reviewList");
  const message = document.getElementById("message");
  const logoutButton = document.getElementById("logoutButton");

  let unsubscribeReviews = null;

  function showMessage(text) {
    message.textContent = text;
  }

  auth.onAuthStateChanged((user) => {
    if (!user || user.uid !== ADMIN_UID) {
      window.location.href = "admin.html";
      return;
    }

    showMessage("Loading customer reviews...");

    unsubscribeReviews = db.collection("reviews")
      .onSnapshot((snapshot) => {
        reviewList.replaceChildren();

        if (snapshot.empty) {
          showMessage("No customer reviews found.");
          return;
        }

        showMessage("Total Reviews: " + snapshot.size);

        snapshot.forEach((doc) => {
          const data = doc.data();

          const card = document.createElement("div");
          card.className = "card";

          const name = document.createElement("h3");
          name.textContent = data.name || "Customer";

          const stars = document.createElement("div");
          stars.className = "stars";
          stars.textContent = "★".repeat(
            Math.max(0, Math.min(5, Number(data.rating) || 0))
          );

          const reviewText = document.createElement("p");
          reviewText.textContent = data.message || "";

          const status = document.createElement("p");
          status.textContent = data.approved
            ? "Status: Approved"
            : "Status: Pending";

          const approveButton = document.createElement("button");
          approveButton.textContent = data.approved
            ? "Already Approved"
            : "APPROVE REVIEW";
          approveButton.disabled = !!data.approved;

          approveButton.addEventListener("click", async () => {
            approveButton.disabled = true;

            try {
              await db.collection("reviews").doc(doc.id).update({
                approved: true
              });
            } catch (error) {
              console.error(error);
              alert("Could not approve review.");
              approveButton.disabled = false;
            }
          });

          const deleteButton = document.createElement("button");
          deleteButton.className = "delete";
          deleteButton.textContent = "DELETE";

          deleteButton.addEventListener("click", async () => {
            if (!confirm("Are you sure you want to delete this review?")) {
              return;
            }

            deleteButton.disabled = true;

            try {
              await db.collection("reviews").doc(doc.id).delete();
            } catch (error) {
              console.error(error);
              alert("Could not delete review.");
              deleteButton.disabled = false;
            }
          });

          card.append(
            name,
            stars,
            reviewText,
            status,
            approveButton,
            deleteButton
          );

          reviewList.appendChild(card);
        });
      }, (error) => {
        console.error(error);
        showMessage("Unable to load reviews. Check Firestore Rules.");
      });
  });

  logoutButton.addEventListener("click", async () => {
    if (unsubscribeReviews) unsubscribeReviews();

    try {
      await auth.signOut();
      window.location.href = "admin.html";
    } catch (error) {
      console.error(error);
      alert("Logout failed.");
    }
  });
});

