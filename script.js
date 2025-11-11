
        // Fee data (simulating API response)
        const feeData = [
            { course: "B.Tech (CSE/ECE/ME)", duration: "4 Years", annualFee: "₹2,50,000", totalFee: "₹10,00,000" },
            { course: "MBA", duration: "2 Years", annualFee: "₹3,50,000", totalFee: "₹7,00,000" },
            { course: "M.Tech", duration: "2 Years", annualFee: "₹2,00,000", totalFee: "₹4,00,000" },
            { course: "BBA", duration: "3 Years", annualFee: "₹1,80,000", totalFee: "₹5,40,000" },
            { course: "BCA", duration: "3 Years", annualFee: "₹1,50,000", totalFee: "₹4,50,000" }
        ];

        // REPLACE WITH YOUR PIPEDREAM ENDPOINT
        const PIPEDREAM_ENDPOINT = 'https://eoifipmxs8r2jth.m.pipedream.net';

        function openFeeModal() {
            document.getElementById('feeModal').classList.add('active');
            loadFeeData();
        }

        function closeFeeModal() {
            document.getElementById('feeModal').classList.remove('active');
        }

        function openApplyModal() {
            document.getElementById('applyModal').classList.add('active');
        }

        function closeApplyModal() {
            document.getElementById('applyModal').classList.remove('active');
        }

        function loadFeeData() {
            const tbody = document.getElementById('feeTableBody');
            tbody.innerHTML = feeData.map(item => `
                <tr>
                    <td>${item.course}</td>
                    <td>${item.duration}</td>
                    <td>${item.annualFee}</td>
                    <td>${item.totalFee}</td>
                </tr>
            `).join('');
        }

       function downloadBrochure() {
  const link = document.createElement('a');
  link.href = 'assets/Challenges and Ethical Considerations.pdf';
  link.setAttribute('download', 'Challenges and Ethical Considerations.pdf');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

        function showAlert(message, type) {
            const alertBox = document.getElementById('alertBox');
            alertBox.textContent = message;
            alertBox.className = `alert ${type} active`;
            setTimeout(() => {
                alertBox.classList.remove('active');
            }, 5000);
        }

        document.getElementById('leadForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = {
                fullName: document.getElementById('fullName').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                state: document.getElementById('state').value,
                course: document.getElementById('course').value,
                intakeYear: document.getElementById('intakeYear').value,
                consent: document.getElementById('consent').checked,
                university: 'MIT University',
                timestamp: new Date().toISOString()
            };

            try {
                const response = await fetch(PIPEDREAM_ENDPOINT, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(formData)
                });

                if (response.ok) {
                    showAlert('Application submitted successfully! We will contact you soon.', 'success');
                    document.getElementById('leadForm').reset();
                    setTimeout(() => closeApplyModal(), 3000);
                } else {
                    throw new Error('Submission failed');
                }
            } catch (error) {
                showAlert('Error submitting application. Please try again.', 'error');
                console.error('Error:', error);
            }
        });

        // Close modals on outside click
        window.onclick = function(event) {
            if (event.target.classList.contains('modal')) {
                event.target.classList.remove('active');
            }
        }
    