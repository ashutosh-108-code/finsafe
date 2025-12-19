 // Application State and Data
        const appState = {
            currentPage: 'home',
            riskData: null,
            scamData: null,
            checksCount: 0,
            safeDecisions: 0,
            moneySaved: 0,
            achievements: {
                firstCheck: { unlocked: false, title: "First Check", icon: "fa-star" },
                safeDecision: { unlocked: false, title: "Safe Choice", icon: "fa-shield-alt" },
                scamDetected: { unlocked: false, title: "Scam Buster", icon: "fa-user-shield" },
                threeChecks: { unlocked: false, title: "Regular Checker", icon: "fa-trophy" }
            }
        };

        // Mock data for FAQs
        const faqData = [
            {
                question: "What is EMI?",
                answer: "EMI (Equated Monthly Installment) is a fixed payment amount made by a borrower to a lender at a specified date each calendar month. EMIs are used to pay off both interest and principal each month, so that over a specified number of years, the loan is paid off in full."
            },
            {
                question: "Why are credit cards risky?",
                answer: "Credit cards can be risky because they allow you to spend money you don't have, often with high interest rates (typically 18-42% annually). If you only pay the minimum amount due, you can accumulate debt quickly. They also have various fees and can negatively impact your credit score if not managed properly."
            },
            {
                question: "What happens if I miss a payment?",
                answer: "Missing a payment can result in: 1) Late payment fees, 2) Increased interest rates, 3) Negative impact on your credit score, 4) Possible collection calls, and 5) In severe cases, legal action. Always contact your lender immediately if you anticipate missing a payment to discuss alternatives."
            },
            {
                question: "How much of my income should go to EMI?",
                answer: "Financial experts generally recommend that your total EMIs (for all loans) should not exceed 40% of your monthly income. A safer range is 30% or less. This ensures you have enough money for living expenses, savings, and emergencies."
            },
            {
                question: "What is a good credit score?",
                answer: "In India, credit scores range from 300-900. A score above 750 is generally considered excellent, 700-749 is good, 650-699 is fair, and below 650 is poor. A higher credit score makes it easier to get loans with better interest rates and terms."
            },
            {
                question: "How can I avoid financial scams?",
                answer: "1) Never share OTPs, passwords, or PINs with anyone. 2) Verify unexpected calls/messages directly with your bank. 3) Don't click on suspicious links. 4) Be wary of 'too good to be true' offers. 5) Check the sender's details carefully. 6) Use official apps/websites for financial transactions."
            }
        ];

        // Scam message examples
        const scamExamples = {
            1: "Congratulations! You've been selected for a pre-approved personal loan of ₹5,00,000 at 7% interest. Click here to claim: http://fakebank-offer.com/apply",
            2: "Investment Alert: Get 300% returns in 3 months on our crypto trading platform. Limited spots available. Register now: http://super-investments.net",
            3: "URGENT: Your bank account has been temporarily suspended due to suspicious activity. Verify your details immediately to restore access: http://secure-bank-verify.com"
        };

        // Initialize the application
        document.addEventListener('DOMContentLoaded', function() {
            initializeNavigation();
            initializeDecisionChecker();
            initializeScamChecker();
            initializeLearnPage();
            initializeThemeToggle();
            initializeTipsCarousel();
            loadUserPreferences();
            
            // Show onboarding on first visit
            if (!localStorage.getItem('finSafeOnboardingShown')) {
                setTimeout(() => {
                    showToast('Welcome to FinSafe AI! Start by checking a financial decision.', 'info');
                    localStorage.setItem('finSafeOnboardingShown', 'true');
                }, 2000);
            }
        });

        // Navigation functionality
        function initializeNavigation() {
            const navLinks = document.querySelectorAll('.nav-link');
            const mobileMenuBtn = document.getElementById('mobileMenuBtn');
            const navLinksContainer = document.getElementById('navLinks');
            
            // Handle navigation link clicks
            navLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const page = this.getAttribute('data-page');
                    navigateToPage(page);
                    
                    // Update active state
                    updateNavigationActiveState(page);
                });
            });
            
            // Handle mobile menu button
            mobileMenuBtn.addEventListener('click', function() {
                navLinksContainer.classList.toggle('active');
                this.querySelector('i').classList.toggle('fa-bars');
                this.querySelector('i').classList.toggle('fa-times');
            });
            
            // Handle mobile bottom navigation
            document.querySelectorAll('.mobile-bottom-nav .nav-item').forEach(item => {
                item.addEventListener('click', function(e) {
                    e.preventDefault();
                    const page = this.getAttribute('data-page');
                    navigateToPage(page);
                    updateNavigationActiveState(page);
                });
            });
            
            // Handle footer navigation links
            document.querySelectorAll('.footer-links a[data-page]').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const page = this.getAttribute('data-page');
                    navigateToPage(page);
                    updateNavigationActiveState(page);
                });
            });
            
            // Handle CTA button on homepage
            document.querySelector('.hero-content .btn').addEventListener('click', function(e) {
                e.preventDefault();
                navigateToPage('checker');
                updateNavigationActiveState('checker');
            });
        }

        function updateNavigationActiveState(page) {
            // Update main navigation
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            document.querySelector(`.nav-link[data-page="${page}"]`)?.classList.add('active');
            
            // Update mobile bottom navigation
            document.querySelectorAll('.mobile-bottom-nav .nav-item').forEach(l => l.classList.remove('active'));
            document.querySelector(`.mobile-bottom-nav .nav-item[data-page="${page}"]`)?.classList.add('active');
            
            // Close mobile menu if open
            document.getElementById('navLinks').classList.remove('active');
            document.querySelector('#mobileMenuBtn i').classList.remove('fa-times');
            document.querySelector('#mobileMenuBtn i').classList.add('fa-bars');
        }

        // Page navigation function
        function navigateToPage(page) {
            // Hide all pages
            document.querySelectorAll('.page').forEach(p => {
                p.style.display = 'none';
            });
            
            // Show the selected page
            document.getElementById(`${page}Page`).style.display = 'block';
            
            // Update app state
            appState.currentPage = page;
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
            // Provide haptic feedback on mobile
            provideHapticFeedback('success');
        }

        // Theme Toggle functionality
        function initializeThemeToggle() {
            const themeToggle = document.getElementById('themeToggle');
            const icon = themeToggle.querySelector('i');
            
            // Check for saved theme or prefer-color-scheme
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            const savedTheme = localStorage.getItem('finSafeTheme');
            
            if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
                enableDarkMode();
                icon.className = 'fas fa-sun';
            }
            
            themeToggle.addEventListener('click', function() {
                if (document.body.classList.contains('dark-mode')) {
                    disableDarkMode();
                    icon.className = 'fas fa-moon';
                } else {
                    enableDarkMode();
                    icon.className = 'fas fa-sun';
                }
            });
        }

        function enableDarkMode() {
            document.body.classList.add('dark-mode');
            localStorage.setItem('finSafeTheme', 'dark');
            showToast('Dark mode enabled', 'info');
        }

        function disableDarkMode() {
            document.body.classList.remove('dark-mode');
            localStorage.setItem('finSafeTheme', 'light');
            showToast('Light mode enabled', 'info');
        }

        // Tips Carousel functionality
        function initializeTipsCarousel() {
            const slides = document.querySelectorAll('.carousel-slide');
            const dots = document.querySelectorAll('.dot');
            const prevBtn = document.querySelector('.carousel-btn.prev');
            const nextBtn = document.querySelector('.carousel-btn.next');
            let currentSlide = 0;

            function showSlide(index) {
                slides.forEach(slide => slide.classList.remove('active'));
                dots.forEach(dot => dot.classList.remove('active'));
                
                currentSlide = (index + slides.length) % slides.length;
                
                slides[currentSlide].classList.add('active');
                dots[currentSlide].classList.add('active');
                
                // Update carousel position
                document.querySelector('.carousel-container').style.transform = 
                    `translateX(-${currentSlide * 100}%)`;
            }

            function nextSlide() {
                showSlide(currentSlide + 1);
            }

            function prevSlide() {
                showSlide(currentSlide - 1);
            }

            // Auto-advance slides
            let slideInterval = setInterval(nextSlide, 5000);

            // Pause on hover
            const carousel = document.querySelector('.tips-carousel');
            carousel.addEventListener('mouseenter', () => clearInterval(slideInterval));
            carousel.addEventListener('mouseleave', () => {
                slideInterval = setInterval(nextSlide, 5000);
            });

            // Event listeners
            prevBtn.addEventListener('click', () => {
                prevSlide();
                clearInterval(slideInterval);
                slideInterval = setInterval(nextSlide, 5000);
            });

            nextBtn.addEventListener('click', () => {
                nextSlide();
                clearInterval(slideInterval);
                slideInterval = setInterval(nextSlide, 5000);
            });

            dots.forEach((dot, index) => {
                dot.addEventListener('click', () => {
                    showSlide(index);
                    clearInterval(slideInterval);
                    slideInterval = setInterval(nextSlide, 5000);
                });
            });

            // Keyboard navigation
            document.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowLeft') prevSlide();
                if (e.key === 'ArrowRight') nextSlide();
            });
        }

        // Decision Checker functionality - FIXED
        function initializeDecisionChecker() {
            const decisionForm = document.getElementById('decisionForm');
            const loadingSpinner = document.getElementById('formLoading');
            
            decisionForm.addEventListener('submit', async function(e) {
                e.preventDefault();
                
                // Show loading spinner
                loadingSpinner.classList.add('active');
                
                // Simulate API call delay
                await new Promise(resolve => setTimeout(resolve, 1000));
                
                // Get form values
                const income = parseFloat(document.getElementById('income').value) || 0;
                const expenses = parseFloat(document.getElementById('expenses').value) || 0;
                const decisionType = document.getElementById('decisionType').value;
                const amount = parseFloat(document.getElementById('amount').value) || 0;
                const emi = parseFloat(document.getElementById('emi').value) || 0;
                const interest = parseFloat(document.getElementById('interest').value) || 0;
                
                // Calculate risk
                const riskResult = calculateRisk(income, expenses, decisionType, amount, emi, interest);
                
                // Hide loading spinner
                loadingSpinner.classList.remove('active');
                
                // Update UI with results
                updateRiskDisplay(riskResult);
                
                // Update progress tracker
                updateProgressTracker(riskResult);
                
                // Save user preferences
                saveUserPreferences();
                
                // Provide feedback
                provideHapticFeedback(riskResult.riskLevel.toLowerCase());
                
                // Show success toast
                showToast(`Risk analysis completed! Your decision is ${riskResult.riskLevel}.`, 'success');
            });
            
            // Real-time input guidance
            addInputGuidance();
            
            // Auto-calculate EMI if amount and interest are provided
            document.getElementById('amount').addEventListener('blur', autoCalculateEMI);
            document.getElementById('interest').addEventListener('blur', autoCalculateEMI);
        }

        function addInputGuidance() {
            const incomeInput = document.getElementById('income');
            const expenseInput = document.getElementById('expenses');
            const emiInput = document.getElementById('emi');
            
            incomeInput.addEventListener('input', function() {
                const value = parseFloat(this.value) || 0;
                const guidance = document.getElementById('incomeGuidance');
                
                if (value < 15000) {
                    guidance.innerHTML = '<i class="fas fa-exclamation-triangle"></i> <span>Consider part-time work to increase income</span>';
                    guidance.style.color = "var(--danger-color)";
                } else if (value < 30000) {
                    guidance.innerHTML = '<i class="fas fa-info-circle"></i> <span>Moderate income level</span>';
                    guidance.style.color = "var(--risky-color)";
                } else {
                    guidance.innerHTML = '<i class="fas fa-check-circle"></i> <span>Good income level for financial planning</span>';
                    guidance.style.color = "var(--safe-color)";
                }
            });
            
            expenseInput.addEventListener('input', function() {
                const income = parseFloat(incomeInput.value) || 0;
                const expenses = parseFloat(this.value) || 0;
                const guidance = document.getElementById('expensesGuidance');
                
                if (income > 0 && expenses > 0) {
                    const percentage = (expenses / income * 100).toFixed(1);
                    if (percentage > 70) {
                        guidance.innerHTML = `<i class="fas fa-exclamation-triangle"></i> <span>Expenses are ${percentage}% of income - consider budgeting</span>`;
                        guidance.style.color = "var(--danger-color)";
                    } else if (percentage > 50) {
                        guidance.innerHTML = `<i class="fas fa-info-circle"></i> <span>Expenses are ${percentage}% of income</span>`;
                        guidance.style.color = "var(--risky-color)";
                    } else {
                        guidance.innerHTML = `<i class="fas fa-check-circle"></i> <span>Good expense ratio (${percentage}% of income)</span>`;
                        guidance.style.color = "var(--safe-color)";
                    }
                }
            });
            
            emiInput.addEventListener('input', showEMIPercentage);
            incomeInput.addEventListener('input', showEMIPercentage);
        }

        function showEMIPercentage() {
            const income = parseFloat(document.getElementById('income').value) || 0;
            const emi = parseFloat(document.getElementById('emi').value) || 0;
            const indicator = document.getElementById('emiIndicator');
            
            if (income > 0 && emi > 0) {
                const percentage = (emi / income * 100).toFixed(1);
                indicator.innerHTML = `${percentage}% of income`;
                
                if (percentage > 40) {
                    indicator.style.color = "var(--danger-color)";
                    indicator.innerHTML += ' <i class="fas fa-exclamation-circle"></i>';
                } else if (percentage > 30) {
                    indicator.style.color = "var(--risky-color)";
                    indicator.innerHTML += ' <i class="fas fa-exclamation-triangle"></i>';
                } else {
                    indicator.style.color = "var(--safe-color)";
                    indicator.innerHTML += ' <i class="fas fa-check-circle"></i>';
                }
            } else {
                indicator.innerHTML = '';
            }
        }

        // Risk calculation logic
        function calculateRisk(income, expenses, decisionType, amount, emi, interest) {
            // Calculate disposable income
            const disposableIncome = income - expenses;
            
            // Default calculations if EMI is not provided
            let calculatedEMI = emi;
            if (emi === 0 && amount > 0 && interest > 0) {
                // Simple EMI calculation: P * r * (1+r)^n / ((1+r)^n - 1)
                // Using 3-year tenure as default
                const monthlyRate = interest / 100 / 12;
                const tenureMonths = 36;
                calculatedEMI = amount * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths) / 
                               (Math.pow(1 + monthlyRate, tenureMonths) - 1);
                calculatedEMI = Math.round(calculatedEMI);
            } else if (emi === 0 && amount > 0) {
                // If no interest provided, assume 12% and 3-year tenure
                const monthlyRate = 0.12 / 12;
                const tenureMonths = 36;
                calculatedEMI = amount * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths) / 
                               (Math.pow(1 + monthlyRate, tenureMonths) - 1);
                calculatedEMI = Math.round(calculatedEMI);
            }
            
            // Calculate EMI as percentage of income
            const emiPercentage = income > 0 ? (calculatedEMI / income) * 100 : 0;
            
            // Calculate EMI as percentage of disposable income
            const emiDisposablePercentage = disposableIncome > 0 ? (calculatedEMI / disposableIncome) * 100 : 100;
            
            // Determine risk level based on EMI percentage
            let riskLevel, riskScore, explanation, alternative;
            
            if (emiPercentage > 40 || emiDisposablePercentage > 70) {
                riskLevel = "Dangerous";
                riskScore = Math.min(90 + Math.floor(Math.random() * 10), 100);
                explanation = `This EMI represents ${emiPercentage.toFixed(1)}% of your monthly income, which is dangerously high. At this rate, you'll have very little left for emergencies, savings, or unexpected expenses.`;
                alternative = "Consider reducing the loan amount, extending the tenure significantly, or postponing this purchase until your income increases. Look for cheaper alternatives or save up for a larger down payment.";
            } else if (emiPercentage >= 30 || emiDisposablePercentage >= 50) {
                riskLevel = "Risky";
                riskScore = Math.min(60 + Math.floor(Math.random() * 20), 89);
                explanation = `This EMI represents ${emiPercentage.toFixed(1)}% of your monthly income, which is on the higher side. While manageable, it leaves limited room for other financial goals or unexpected expenses.`;
                alternative = "Try to reduce the EMI by extending the loan tenure or making a larger down payment. Consider if this purchase is essential or if there are more affordable options available.";
            } else {
                riskLevel = "Safe";
                riskScore = Math.max(10, Math.floor(emiPercentage * 2) + Math.floor(Math.random() * 10));
                explanation = `This EMI represents ${emiPercentage.toFixed(1)}% of your monthly income, which is within safe limits. You should have enough disposable income for other expenses and savings.`;
                alternative = "This looks like a reasonable financial decision. To make it even safer, consider setting up automatic payments and building an emergency fund equal to 3-6 months of EMIs.";
            }
            
            // Adjust based on decision type
            if (decisionType === "credit") {
                explanation += " Credit cards often have higher interest rates than personal loans, so consider comparing alternatives.";
            } else if (decisionType === "subscription") {
                explanation += " Remember that subscriptions are recurring expenses that can add up over time.";
            }
            
            return {
                riskLevel,
                riskScore,
                explanation,
                alternative,
                emiPercentage: emiPercentage.toFixed(1),
                calculatedEMI: Math.round(calculatedEMI),
                amount,
                decisionType,
                disposableIncome,
                emiDisposablePercentage: emiDisposablePercentage.toFixed(1)
            };
        }

        // Update risk display with results - FIXED
        function updateRiskDisplay(riskResult) {
            // Hide empty state and show results
            document.getElementById('emptyResult').style.display = 'none';
            document.getElementById('resultsContainer').style.display = 'block';
            
            // Update risk badge
            const riskBadge = document.getElementById('riskBadge');
            riskBadge.className = `risk-badge ${riskResult.riskLevel.toLowerCase()}`;
            const iconClass = riskResult.riskLevel === 'Safe' ? 'fa-check-circle' : 
                            riskResult.riskLevel === 'Risky' ? 'fa-exclamation-triangle' : 'fa-exclamation-circle';
            riskBadge.innerHTML = `<i class="fas ${iconClass}"></i> <span id="riskLevel">${riskResult.riskLevel}</span>`;
            
            // Update risk score
            document.getElementById('riskScore').textContent = riskResult.riskScore;
            
            // Update explanation
            document.getElementById('riskExplanation').textContent = riskResult.explanation;
            
            // Update alternative suggestion
            document.getElementById('alternativeSuggestion').textContent = riskResult.alternative;
            
            // Update risk meter and needle position - FIXED
            updateRiskMeter(riskResult.riskScore);
            
            // Update financial health score - FIXED
            updateFinancialHealthScore(riskResult);
            
            // Update app state
            appState.riskData = riskResult;
        }

        // Create visual risk meter - FIXED
        function updateRiskMeter(score) {
            const needle = document.getElementById('meterNeedle');
            const needlePosition = Math.min(score, 100);
            
            // Calculate left position percentage
            const leftPosition = needlePosition + '%';
            
            // Animate needle movement
            needle.style.left = leftPosition;
            
            // Set needle color based on score
            if (score > 60) {
                needle.style.background = 'var(--danger-color)';
                needle.style.borderRadius = '2px';
            } else if (score > 30) {
                needle.style.background = 'var(--risky-color)';
                needle.style.borderRadius = '2px';
            } else {
                needle.style.background = 'var(--safe-color)';
                needle.style.borderRadius = '2px';
            }
        }

        // Update financial health score - FIXED
        function updateFinancialHealthScore(riskResult) {
            // Calculate health score (inverse of risk score)
            const healthScore = Math.max(30, 100 - riskResult.riskScore);
            document.getElementById('healthScore').textContent = healthScore;
            
            // Update circle progress
            const circle = document.getElementById('scoreCircleFill');
            const circumference = 2 * Math.PI * 45;
            const offset = circumference - (healthScore / 100) * circumference;
            circle.style.strokeDashoffset = offset;
            
            // Set circle color based on health score
            if (healthScore > 70) {
                circle.style.stroke = 'var(--safe-color)';
            } else if (healthScore > 50) {
                circle.style.stroke = 'var(--risky-color)';
            } else {
                circle.style.stroke = 'var(--danger-color)';
            }
            
            // Update progress bars
            const emiLoad = Math.min(riskResult.emiPercentage, 100);
            const savingsRate = Math.max(0, 100 - emiLoad);
            
            document.getElementById('emiLoadBar').style.width = `${emiLoad}%`;
            document.getElementById('emiLoadValue').textContent = `${emiLoad}%`;
            
            document.getElementById('savingsRateBar').style.width = `${savingsRate}%`;
            document.getElementById('savingsRateValue').textContent = `${savingsRate}%`;
            
            // Set progress bar colors
            document.getElementById('emiLoadBar').style.background = 
                emiLoad > 40 ? 'var(--danger-color)' : 
                emiLoad > 30 ? 'var(--risky-color)' : 'var(--safe-color)';
                
            document.getElementById('savingsRateBar').style.background = 
                savingsRate > 30 ? 'var(--safe-color)' : 
                savingsRate > 20 ? 'var(--risky-color)' : 'var(--danger-color)';
        }

        // Auto-calculate EMI function
        function autoCalculateEMI() {
            const amount = parseFloat(document.getElementById('amount').value) || 0;
            const interest = parseFloat(document.getElementById('interest').value) || 12;
            
            if (amount > 0 && !document.getElementById('emi').value) {
                // Simple EMI calculation with default 3-year tenure
                const monthlyRate = interest / 100 / 12;
                const tenureMonths = 36;
                const emi = amount * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths) / 
                           (Math.pow(1 + monthlyRate, tenureMonths) - 1);
                
                document.getElementById('emi').value = Math.round(emi);
                showEMIPercentage();
            }
        }

        // Update progress tracker
        function updateProgressTracker(riskResult) {
            // Increment checks count
            appState.checksCount++;
            document.getElementById('checksCount').textContent = appState.checksCount;
            
            // Increment safe decisions if applicable
            if (riskResult.riskLevel === 'Safe') {
                appState.safeDecisions++;
                document.getElementById('safeDecisions').textContent = appState.safeDecisions;
                
                // Check for safe decision achievement
                if (!appState.achievements.safeDecision.unlocked) {
                    unlockAchievement('safeDecision');
                }
            }
            
            // Calculate and update potential savings
            if (riskResult.riskLevel === 'Dangerous') {
                const potentialLoss = riskResult.amount * 0.3; // Estimate 30% potential loss
                appState.moneySaved += Math.round(potentialLoss);
                document.getElementById('moneySaved').textContent = `₹${appState.moneySaved.toLocaleString()}`;
            }
            
            // Check for first check achievement
            if (appState.checksCount === 1 && !appState.achievements.firstCheck.unlocked) {
                unlockAchievement('firstCheck');
            }
            
            // Check for three checks achievement
            if (appState.checksCount >= 3 && !appState.achievements.threeChecks.unlocked) {
                unlockAchievement('threeChecks');
            }
            
            // Save to localStorage
            localStorage.setItem('finSafeStats', JSON.stringify({
                checksCount: appState.checksCount,
                safeDecisions: appState.safeDecisions,
                moneySaved: appState.moneySaved
            }));
        }

        // Load user preferences
        function loadUserPreferences() {
            // Load stats
            const savedStats = localStorage.getItem('finSafeStats');
            if (savedStats) {
                const stats = JSON.parse(savedStats);
                appState.checksCount = stats.checksCount || 0;
                appState.safeDecisions = stats.safeDecisions || 0;
                appState.moneySaved = stats.moneySaved || 0;
                
                document.getElementById('checksCount').textContent = appState.checksCount;
                document.getElementById('safeDecisions').textContent = appState.safeDecisions;
                document.getElementById('moneySaved').textContent = `₹${appState.moneySaved.toLocaleString()}`;
            }
            
            // Load preferences
            const savedPrefs = localStorage.getItem('finSafePreferences');
            if (savedPrefs) {
                const prefs = JSON.parse(savedPrefs);
                document.getElementById('income').value = prefs.income || '';
                document.getElementById('expenses').value = prefs.expenses || '';
            }
        }

        // Save user preferences
        function saveUserPreferences() {
            const preferences = {
                income: document.getElementById('income').value,
                expenses: document.getElementById('expenses').value,
                currency: '₹'
            };
            
            localStorage.setItem('finSafePreferences', JSON.stringify(preferences));
        }

        // Scam Checker functionality
        function initializeScamChecker() {
            const analyzeBtn = document.getElementById('analyzeMessageBtn');
            const exampleBtns = document.querySelectorAll('.example-btn');
            
            analyzeBtn.addEventListener('click', function() {
                const message = document.getElementById('messageInput').value.trim();
                
                if (!message) {
                    showToast('Please paste a message to analyze.', 'warning');
                    return;
                }
                
                analyzeMessage(message);
            });
            
            // Example buttons
            exampleBtns.forEach(btn => {
                btn.addEventListener('click', function() {
                    const exampleNum = this.getAttribute('data-example');
                    document.getElementById('messageInput').value = scamExamples[exampleNum];
                    showToast(`Example ${exampleNum} loaded. Click "Analyze Message" to check.`, 'info');
                });
            });
        }

        // Analyze message for scam indicators
        function analyzeMessage(message) {
            // Simple mock analysis based on keywords
            const scamIndicators = [
                { keyword: 'urgent', weight: 2 },
                { keyword: 'congratulation', weight: 1 },
                { keyword: 'click here', weight: 3 },
                { keyword: 'verify', weight: 2 },
                { keyword: 'suspended', weight: 2 },
                { keyword: 'pre-approved', weight: 1 },
                { keyword: 'limited time', weight: 1 },
                { keyword: 'http://', weight: 3 },
                { keyword: '300%', weight: 3 },
                { keyword: 'guaranteed', weight: 2 },
                { keyword: 'free', weight: 1 },
                { keyword: 'winner', weight: 2 },
                { keyword: 'password', weight: 3 },
                { keyword: 'otp', weight: 3 },
                { keyword: 'account', weight: 1 }
            ];
            
            // Calculate scam score
            let scamScore = 0;
            const lowerMessage = message.toLowerCase();
            
            scamIndicators.forEach(indicator => {
                if (lowerMessage.includes(indicator.keyword)) {
                    scamScore += indicator.weight;
                }
            });
            
            // Cap the score
            scamScore = Math.min(scamScore, 10);
            
            // Determine verdict
            let verdict, explanation, safetyTips;
            
            if (scamScore >= 7) {
                verdict = "Likely Scam";
                explanation = "This message contains multiple red flags commonly found in financial scams: urgency, requests for personal information, suspicious links, and promises of unrealistic returns.";
                safetyTips = [
                    "Do not click any links in this message",
                    "Never share OTPs, passwords, or PINs with anyone",
                    "Verify any claims directly with your bank using official contact information",
                    "Delete this message immediately"
                ];
                
                // Check for scam detection achievement
                if (!appState.achievements.scamDetected.unlocked) {
                    unlockAchievement('scamDetected');
                }
                
                provideHapticFeedback('danger');
            } else if (scamScore >= 4) {
                verdict = "Suspicious";
                explanation = "This message shows some warning signs of potential scams. While it might be legitimate, you should proceed with extreme caution and verify through official channels.";
                safetyTips = [
                    "Verify the sender's identity through official channels",
                    "Look for spelling and grammar errors which are common in scams",
                    "Check if the offer seems too good to be true (it probably is)",
                    "Contact the organization directly using contact info from their official website"
                ];
                provideHapticFeedback('warning');
            } else {
                verdict = "Possibly Safe";
                explanation = "This message doesn't show obvious signs of being a scam, but you should still verify any financial offers through official channels before taking action.";
                safetyTips = [
                    "Always verify financial offers through official channels",
                    "Be cautious even with messages that appear legitimate",
                    "Keep your personal and financial information secure",
                    "Regularly monitor your bank statements for unauthorized transactions"
                ];
                provideHapticFeedback('success');
            }
            
            // Update UI
            updateScamDisplay(verdict, explanation, safetyTips);
            
            // Show toast
            showToast(`Message analyzed: ${verdict}`, verdict === 'Likely Scam' ? 'error' : 'success');
        }

        // Update scam checker display
        function updateScamDisplay(verdict, explanation, safetyTips) {
            // Show result section
            document.getElementById('scamResult').style.display = 'block';
            
            // Update verdict
            const verdictBadge = document.getElementById('verdictBadge');
            verdictBadge.className = `verdict-badge ${verdict.includes('Scam') ? 'scam' : 'safe'}`;
            verdictBadge.textContent = verdict;
            
            // Update verdict text
            document.getElementById('verdictText').textContent = 
                verdict.includes('Scam') ? 'This message is likely a financial scam' : 
                verdict.includes('Suspicious') ? 'This message shows suspicious signs' : 
                'This message appears to be safe';
            
            // Update explanation
            document.getElementById('scamExplanation').textContent = explanation;
            
            // Update safety tips
            const safetyTipsList = document.getElementById('safetyTips');
            safetyTipsList.innerHTML = '';
            
            safetyTips.forEach(tip => {
                const li = document.createElement('li');
                li.textContent = tip;
                safetyTipsList.appendChild(li);
            });
        }

        // Learn & Explain page functionality
        function initializeLearnPage() {
            // Populate FAQ cards
            const faqGrid = document.querySelector('.faq-grid');
            
            faqData.forEach((faq, index) => {
                const faqCard = document.createElement('div');
                faqCard.className = 'card faq-card';
                faqCard.innerHTML = `
                    <div class="faq-question">
                        <span>${faq.question}</span>
                        <i class="fas fa-chevron-down"></i>
                    </div>
                    <div class="faq-answer">
                        <p>${faq.answer}</p>
                    </div>
                `;
                
                // Add click event to toggle answer
                faqCard.addEventListener('click', function() {
                    this.classList.toggle('active');
                    const icon = this.querySelector('.faq-question i');
                    if (this.classList.contains('active')) {
                        icon.className = 'fas fa-chevron-up';
                        provideHapticFeedback('success');
                    } else {
                        icon.className = 'fas fa-chevron-down';
                    }
                });
                
                faqGrid.appendChild(faqCard);
            });
            
            // Search functionality
            const searchInput = document.getElementById('financeSearch');
            searchInput.addEventListener('input', function() {
                const query = this.value.toLowerCase().trim();
                
                if (query.length === 0) {
                    // Reset all FAQs to show
                    document.querySelectorAll('.faq-card').forEach(card => {
                        card.style.display = 'block';
                        card.classList.remove('active');
                        card.querySelector('.faq-question i').className = 'fas fa-chevron-down';
                    });
                    return;
                }
                
                // Filter FAQs based on query
                let hasResults = false;
                document.querySelectorAll('.faq-card').forEach((card, index) => {
                    const question = faqData[index].question.toLowerCase();
                    const answer = faqData[index].answer.toLowerCase();
                    
                    if (question.includes(query) || answer.includes(query)) {
                        card.style.display = 'block';
                        hasResults = true;
                        
                        // Highlight matching text
                        const questionSpan = card.querySelector('.faq-question span');
                        const answerP = card.querySelector('.faq-answer p');
                        
                        // Simple highlighting
                        if (question.includes(query)) {
                            const regex = new RegExp(`(${query})`, 'gi');
                            questionSpan.innerHTML = faqData[index].question.replace(regex, '<mark>$1</mark>');
                        }
                        
                        if (answer.includes(query)) {
                            const regex = new RegExp(`(${query})`, 'gi');
                            answerP.innerHTML = faqData[index].answer.replace(regex, '<mark>$1</mark>');
                        }
                        
                        // Expand if it contains the query
                        if (!card.classList.contains('active')) {
                            card.classList.add('active');
                            card.querySelector('.faq-question i').className = 'fas fa-chevron-up';
                        }
                    } else {
                        card.style.display = 'none';
                    }
                });
                
                // Show no results message
                if (!hasResults) {
                    if (!document.getElementById('noResults')) {
                        const noResults = document.createElement('div');
                        noResults.id = 'noResults';
                        noResults.className = 'card';
                        noResults.innerHTML = `
                            <div style="text-align: center; padding: 40px 20px;">
                                <i class="fas fa-search" style="font-size: 48px; color: var(--text-light); margin-bottom: 20px;"></i>
                                <h3>No matching questions found</h3>
                                <p style="color: var(--text-light); margin-top: 10px;">Try searching for different terms or browse the FAQs below.</p>
                            </div>
                        `;
                        faqGrid.appendChild(noResults);
                    }
                } else {
                    const noResults = document.getElementById('noResults');
                    if (noResults) noResults.remove();
                }
            });
            
            // Add keyboard shortcut (Ctrl/Cmd + F to focus search)
            document.addEventListener('keydown', function(e) {
                if ((e.ctrlKey || e.metaKey) && e.key === 'f' && appState.currentPage === 'learn') {
                    e.preventDefault();
                    document.getElementById('financeSearch').focus();
                }
            });
        }

        // Toast notification system
        function showToast(message, type = 'info') {
            const toastContainer = document.getElementById('toastContainer');
            const toastId = 'toast-' + Date.now();
            
            const toast = document.createElement('div');
            toast.id = toastId;
            toast.className = `toast ${type}`;
            toast.innerHTML = `
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
                <span>${message}</span>
                <button class="toast-close" onclick="removeToast('${toastId}')">
                    <i class="fas fa-times"></i>
                </button>
            `;
            
            toastContainer.appendChild(toast);
            
            // Animation
            setTimeout(() => toast.classList.add('show'), 10);
            
            // Auto remove after 5 seconds
            setTimeout(() => {
                removeToast(toastId);
            }, 5000);
            
            // Return toast ID for manual removal
            return toastId;
        }

        function removeToast(toastId) {
            const toast = document.getElementById(toastId);
            if (toast) {
                toast.classList.remove('show');
                setTimeout(() => toast.remove(), 300);
            }
        }

        // Haptic feedback for mobile
        function provideHapticFeedback(type) {
            if ('vibrate' in navigator) {
                switch(type) {
                    case 'success':
                        navigator.vibrate([50, 50, 50]);
                        break;
                    case 'warning':
                        navigator.vibrate([200]);
                        break;
                    case 'danger':
                        navigator.vibrate([300, 100, 300]);
                        break;
                    default:
                        navigator.vibrate([50]);
                }
            }
        }

        // Achievement system
        function unlockAchievement(key) {
            if (!appState.achievements[key] || appState.achievements[key].unlocked) return;
            
            appState.achievements[key].unlocked = true;
            
            // Show achievement toast
            showToast(`Achievement Unlocked: ${appState.achievements[key].title}!`, 'success');
            
            // Save to localStorage
            const unlocked = JSON.parse(localStorage.getItem('finSafeAchievements') || '[]');
            if (!unlocked.includes(key)) {
                unlocked.push(key);
                localStorage.setItem('finSafeAchievements', JSON.stringify(unlocked));
            }
        }

        // Copy results to clipboard
        function copyResultsToClipboard() {
            if (!appState.riskData) {
                showToast('No results to copy', 'warning');
                return;
            }
            
            const resultText = `
Financial Decision Analysis - FinSafe AI
========================================

Decision Details:
• Risk Level: ${appState.riskData.riskLevel}
• Risk Score: ${appState.riskData.riskScore}/100
• EMI Percentage: ${appState.riskData.emiPercentage}% of income
• EMI Amount: ₹${appState.riskData.calculatedEMI}
• Decision Type: ${appState.riskData.decisionType}

Analysis:
${appState.riskData.explanation}

Safer Alternative:
${appState.riskData.alternative}

----------------------------------------
Generated by FinSafe AI - Your Financial Safety Assistant
            `;
            
            navigator.clipboard.writeText(resultText.trim())
                .then(() => showToast('Results copied to clipboard!', 'success'))
                .catch(() => showToast('Failed to copy results', 'error'));
        }

        // Share results
        function shareResults() {
            if (!appState.riskData) {
                showToast('No results to share', 'warning');
                return;
            }
            
            const shareText = `I just checked my financial decision with FinSafe AI! My decision is rated "${appState.riskData.riskLevel}" with a risk score of ${appState.riskData.riskScore}/100.`;
            
            if (navigator.share) {
                navigator.share({
                    title: 'My Financial Decision Analysis',
                    text: shareText,
                    url: window.location.href
                }).catch(() => {
                    copyResultsToClipboard();
                });
            } else {
                copyResultsToClipboard();
            }
        }

        // Keyboard shortcuts for the entire app
        document.addEventListener('keydown', function(e) {
            // Navigation shortcuts (Alt + Number)
            if (e.altKey) {
                switch(e.key) {
                    case '1':
                        e.preventDefault();
                        navigateToPage('home');
                        updateNavigationActiveState('home');
                        break;
                    case '2':
                        e.preventDefault();
                        navigateToPage('checker');
                        updateNavigationActiveState('checker');
                        break;
                    case '3':
                        e.preventDefault();
                        navigateToPage('scam');
                        updateNavigationActiveState('scam');
                        break;
                    case '4':
                        e.preventDefault();
                        navigateToPage('learn');
                        updateNavigationActiveState('learn');
                        break;
                }
            }
            
            // Form submission (Ctrl/Cmd + Enter)
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                if (appState.currentPage === 'checker') {
                    document.getElementById('decisionForm').dispatchEvent(new Event('submit'));
                }
                if (appState.currentPage === 'scam') {
                    document.getElementById('analyzeMessageBtn').click();
                }
            }
            
            // Theme toggle (Alt + T)
            if (e.altKey && e.key.toLowerCase() === 't') {
                e.preventDefault();
                document.getElementById('themeToggle').click();
            }
        });

        // Global function for removing toast
        window.removeToast = removeToast;
        window.copyResultsToClipboard = copyResultsToClipboard;
        window.shareResults = shareResults;

        // Add some CSS for highlighting
        const style = document.createElement('style');
        style.textContent = `
            mark {
                background-color: rgba(255, 235, 59, 0.3);
                padding: 2px 4px;
                border-radius: 4px;
            }
            
            /* Tooltip styles */
            [data-tooltip] {
                position: relative;
            }
            
            [data-tooltip]:hover::after {
                content: attr(data-tooltip);
                position: absolute;
                bottom: 100%;
                left: 50%;
                transform: translateX(-50%);
                background: var(--text-dark);
                color: white;
                padding: 8px 12px;
                border-radius: 6px;
                font-size: 14px;
                white-space: nowrap;
                z-index: 1000;
                margin-bottom: 8px;
            }
            
            [data-tooltip]:hover::before {
                content: '';
                position: absolute;
                bottom: calc(100% - 6px);
                left: 50%;
                transform: translateX(-50%);
                border: 6px solid transparent;
                border-top-color: var(--text-dark);
                z-index: 1000;
            }
        `;
        document.head.appendChild(style);