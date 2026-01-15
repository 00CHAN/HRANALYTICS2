import streamlit as st
import pandas as pd
import backend
from backend import user_manager, vector_db, ocr_processor, llm_service, evaluation_engine, data_store
import time

# --- Configuration ---
st.set_page_config(page_title="ISRP Academic Promotion System", page_icon="🎓", layout="wide")

# --- Session State Initialization ---
if 'user' not in st.session_state:
    st.session_state.user = None
if 'role' not in st.session_state:
    st.session_state.role = None
if 'logged_in' not in st.session_state:
    st.session_state.logged_in = False
if 'messages' not in st.session_state:
    st.session_state.messages = [{"role": "assistant", "content": "Hello! I am your AI Decision-Support Assistant. How can I help you today?"}]

# --- Auth Functions ---
def login():
    st.markdown("## 🎓 ISRP Academic Promotion System")
    st.markdown("### Role-Based Access Control")

    with st.form("login_form"):
        username = st.text_input("Username")
        password = st.text_input("Password", type="password")
        role = st.selectbox("Role", ["admin", "hr", "faculty", "capp"])
        submit = st.form_submit_button("Login")

        if submit:
            user = user_manager.authenticate(username, password, role)
            if user:
                st.session_state.user = user
                st.session_state.role = role
                st.session_state.logged_in = True
                st.success("Login successful!")
                st.rerun()
            else:
                st.error("Invalid credentials")

    st.info("""
    **Demo Accounts:**
    - Admin: admin / admin123
    - HR: hr / hr123
    - Faculty: faculty / faculty123
    - CAPP: capp / capp123
    """)

def logout():
    st.session_state.user = None
    st.session_state.role = None
    st.session_state.logged_in = False
    st.session_state.messages = [{"role": "assistant", "content": "Hello! I am your AI Decision-Support Assistant. How can I help you today?"}]
    st.rerun()

# --- Shared Components ---
def render_chatbot():
    st.subheader("🤖 AI Decision-Support Assistant")

    # Display chat messages
    for message in st.session_state.messages:
        with st.chat_message(message["role"]):
            st.markdown(message["content"])

    # Chat input
    if prompt := st.chat_input("Ask about eligibility, rules, or trends..."):
        st.session_state.messages.append({"role": "user", "content": prompt})
        with st.chat_message("user"):
            st.markdown(prompt)

        with st.chat_message("assistant"):
            with st.spinner("Analyzing rules and documents..."):
                # RAG: Retrieve context
                results = vector_db.query(prompt)
                context = ""
                if results and 'documents' in results:
                     context = "\n".join([doc[0] for doc in results['documents'] if doc])

                # LLM Generation
                response = llm_service.generate_response(prompt, context)
                st.markdown(response)
                st.session_state.messages.append({"role": "assistant", "content": response})

# --- Role Dashboards ---

def admin_dashboard():
    st.title("Admin Dashboard")
    tab1, tab2, tab3 = st.tabs(["User Management", "System Governance", "Logs & Vector DB"])

    with tab1:
        st.subheader("User Management")
        df_users = pd.DataFrame(data_store.users)
        st.dataframe(df_users[['id', 'username', 'role', 'name', 'department']])
        st.button("Add User (Demo)")

    with tab2:
        st.subheader("ISRP Criteria Management")
        st.write("Current Weights:")
        weights = data_store.system_settings['isrpWeights']
        col1, col2, col3, col4 = st.columns(4)
        col1.metric("Teaching", f"{weights['teaching']*100}%")
        col2.metric("Research", f"{weights['research']*100}%")
        col3.metric("Extension", f"{weights['extension']*100}%")
        col4.metric("Production", f"{weights['production']*100}%")

        st.slider("Adjust Teaching Weight", 0.0, 1.0, weights['teaching'])

    with tab3:
        st.subheader("Audit Trails")
        st.dataframe(pd.DataFrame(data_store.users)) # Mock audit log
        st.subheader("Vector Database Health")
        st.json(data_store.vectorDatabase)

def hr_dashboard():
    st.title("HR Staff Dashboard")
    page = st.sidebar.radio("Navigation", ["Data Ingestion", "Eligibility & Evaluation", "Anomaly Detection", "Query Tool"])

    if page == "Data Ingestion":
        st.header("Multi-Source Data Ingestion")
        uploaded_file = st.file_uploader("Upload 201 File (PDF/Image)", type=['pdf', 'png', 'jpg'])
        if uploaded_file:
            st.info("Scanning document with EasyOCR...")
            # Convert uploaded file to bytes or temp file for OCR
            text = ocr_processor.extract_text(uploaded_file.getvalue())
            st.text_area("Extracted Text", text, height=200)

            if st.button("Index to Vector DB"):
                vector_db.add_document(uploaded_file.name, text, {"uploaded_by": st.session_state.user['username']})
                st.success("Document indexed successfully!")

    elif page == "Eligibility & Evaluation":
        st.header("Eligibility Engine")
        st.dataframe(pd.DataFrame(data_store.applications))
        st.button("Run Automated Evaluation")

    elif page == "Anomaly Detection":
        st.header("Anomaly Detection Alerts")
        for anomaly in data_store.anomalies:
            st.error(f"**{anomaly['type']}** ({anomaly['severity']}): {anomaly['description']} - {anomaly['employeeId']}")

    elif page == "Query Tool":
        render_chatbot()

def faculty_dashboard():
    st.title("Faculty Self-Service")
    page = st.sidebar.radio("Navigation", ["My Profile", "Evaluation Results", "What-If Analysis", "Ask Assistant"])

    user_details = next((u for u in data_store.employees if u['employeeId'] == 'EMP001'), data_store.employees[0]) # Mock mapping

    if page == "My Profile":
        st.header("Profile & Document Management")
        st.json(user_details)
        st.file_uploader("Upload Credentials", type=['pdf', 'png'])

    elif page == "Evaluation Results":
        st.header("Real-Time Evaluation")
        app = data_store.applications[0] # Mock
        st.metric("Current ISRP Score", app['isrpScore'])
        st.bar_chart(app['categoryScores'])

    elif page == "What-If Analysis":
        st.header("Scenario Analysis")
        st.write("Simulate changes to see effect on your promotion eligibility.")

        ter_input = st.selectbox("Projected TER Rating", ["Satisfactory", "Very Satisfactory", "Outstanding"])
        papers_input = st.number_input("Additional Research Papers", 0, 10, 0)

        if st.button("Simulate"):
            result = evaluation_engine.what_if_analysis(1, {"terRating": ter_input, "researchPapers": papers_input})
            if result:
                col1, col2 = st.columns(2)
                col1.metric("Original Score", result['original_score'])
                col2.metric("Projected Score", result['new_score'], delta=result['difference'])

                if result['eligible']:
                    st.success("You would be ELIGIBLE!")
                else:
                    st.warning("Still Ineligible.")

                for exp in result['explanation']:
                    st.write(f"- {exp}")

    elif page == "Ask Assistant":
        render_chatbot()

def capp_dashboard():
    st.title("CAPP Panel Dashboard")
    page = st.sidebar.radio("Navigation", ["Candidates", "Deliberation"])

    if page == "Candidates":
        st.header("Candidate Reports")
        for cand in data_store.cappCandidates:
            with st.expander(f"{cand['name']} - {cand['targetRank']}"):
                st.write(f"Current Rank: {cand['currentRank']}")
                st.write(f"ISRP Score: {cand['isrpScore']}")
                st.button(f"Generate Form 02 for {cand['name']}")
                st.button(f"Generate Form 03 for {cand['name']}")

    elif page == "Deliberation":
        st.header("Final Deliberation")
        st.selectbox("Select Candidate", [c['name'] for c in data_store.cappCandidates])
        st.text_area("Deliberation Notes")
        st.selectbox("Final Verdict", ["Recommended", "Not Recommended", "Needs Review"])
        st.button("Submit Recommendation")

# --- Main App Logic ---

if not st.session_state.logged_in:
    login()
else:
    # Sidebar Info
    with st.sidebar:
        st.write(f"Welcome, **{st.session_state.user['name']}**")
        st.write(f"Role: **{st.session_state.role.upper()}**")
        if st.button("Logout"):
            logout()
        st.divider()

    # Routing
    if st.session_state.role == 'admin':
        admin_dashboard()
    elif st.session_state.role == 'hr':
        hr_dashboard()
    elif st.session_state.role == 'faculty':
        faculty_dashboard()
    elif st.session_state.role == 'capp':
        capp_dashboard()
    else:
        st.error("Unknown Role")
