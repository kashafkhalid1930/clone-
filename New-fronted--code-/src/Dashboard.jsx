import React, { useState } from 'react';
import './Dashboard.css';
import { 
    PersonalDocumentsPage, 
    AcademicInformationPage, 
    AddAcademicInfoPage,
    AdmissionListingPage,
    AdmissionFormPage,
    DashboardHomePage,
    ChangePasswordPage
} from './DashboardPages.jsx';

/* ───── SVG Icon Helpers ───── */
const Icon = ({ path, fill = "none" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {path}
    </svg>
);

const SearchIcon = () => <Icon path={<><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></>} />;
const LayoutDashboardIcon = () => <Icon path={<><rect x="3" y="3" width="7" height="9"></rect><rect x="14" y="3" width="7" height="5"></rect><rect x="14" y="12" width="7" height="9"></rect><rect x="3" y="16" width="7" height="5"></rect></>} />;
const FileTextIcon = () => <Icon path={<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></>} />;
const UserIcon = () => <Icon path={<><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></>} />;
const SettingsIcon = () => <Icon path={<><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></>} />;
const LogOutIcon = () => <Icon path={<><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></>} />;
const MapPinIcon = () => <Icon path={<><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></>} />;
const PhoneIcon = () => <Icon path={<><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></>} />;
const ShieldIcon = () => <Icon path={<><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></>} />;
const CameraIcon = () => <Icon path={<><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></>} />;
const MailIcon = () => <Icon path={<><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></>} />;
const CalendarIcon = () => <Icon path={<><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></>} />;
const BookIcon = () => <Icon path={<><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></>} />;
const MenuIcon = () => <Icon path={<><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></>} />;
const LockIcon = () => <Icon path={<><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></>} />;
const HomeIcon = () => <Icon path={<><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></>} />;
const GlobeIcon = () => <Icon path={<><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></>} />;
const HeartIcon = () => <Icon path={<><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></>} />;

/* ───── Reusable Address Fields Component ───── */
const AddressFields = ({ prefix = '' }) => (
    <>
        <div className="two-column-grid">
            <div className="field-group">
                <label className="field-label">Pick a Country <span className="required">*</span></label>
                <select className="field-input field-select" id={`${prefix}country`}>
                    <option value="">Select Country</option>
                    <option value="pakistan">Pakistan</option>
                    <option value="india">India</option>
                    <option value="uae">UAE</option>
                    <option value="uk">United Kingdom</option>
                    <option value="usa">United States</option>
                    <option value="other">Other</option>
                </select>
            </div>
            <div className="field-group">
                <label className="field-label">Pick a State <span className="required">*</span></label>
                <select className="field-input field-select" id={`${prefix}state`}>
                    <option value="">Select State</option>
                    <option value="punjab">Punjab</option>
                    <option value="sindh">Sindh</option>
                    <option value="kpk">Khyber Pakhtunkhwa</option>
                    <option value="balochistan">Balochistan</option>
                    <option value="islamabad">Islamabad Capital Territory</option>
                    <option value="other">Other</option>
                </select>
            </div>
        </div>
        <div className="two-column-grid">
            <div className="field-group">
                <label className="field-label">Pick a City <span className="required">*</span></label>
                <select className="field-input field-select" id={`${prefix}city`}>
                    <option value="">Select City</option>
                    <option value="sialkot">Sialkot</option>
                    <option value="lahore">Lahore</option>
                    <option value="islamabad">Islamabad</option>
                    <option value="karachi">Karachi</option>
                    <option value="peshawar">Peshawar</option>
                    <option value="other">Other</option>
                </select>
            </div>
            <div className="field-group">
                <label className="field-label">Zip Code</label>
                <div className="field-input-wrapper">
                    <input type="text" className="field-input" placeholder="e.g. 51310" id={`${prefix}zip`} />
                </div>
            </div>
        </div>
        <div className="field-group">
            <label className="field-label">Address <span className="required">*</span></label>
            <textarea className="field-input field-textarea" placeholder="Enter full address" rows="3" id={`${prefix}address`}></textarea>
        </div>
    </>
);

/* ═══════════════════════════════════════════════
   TAB 1 — Personal Details
   ═══════════════════════════════════════════════ */
const PersonalDetailsTab = () => {
    const [disability, setDisability] = useState(false);
    
    const handleUpdate = () => {
        alert("Personal details updated successfully!");
    };
    
    return (
        <div className="form-card fade-in">
            <div className="profile-upload-section">
                <div className="profile-upload-wrapper" title="Upload Photo">
                    <img src="/placeholder-avatar.png" alt="Upload" className="profile-upload-avatar" onError={(e) => { e.target.src = "https://ui-avatars.com/api/?name=Image&background=f3f4f6&color=9ca3af"; }} />
                    <div className="profile-upload-icon"><CameraIcon /></div>
                </div>
            </div>

            <div className="two-column-grid">
                {/* Left Column */}
                <div className="column">
                    <div className="field-group">
                        <label className="field-label">First Name</label>
                        <div className="field-input-wrapper">
                            <div className="field-icon"><UserIcon /></div>
                            <input type="text" className="field-input with-icon" placeholder="First Name" />
                        </div>
                    </div>
                    <div className="field-group">
                        <label className="field-label">Father Name <span className="required">*</span></label>
                        <div className="field-input-wrapper">
                            <input type="text" className="field-input" placeholder="Father Name" required />
                        </div>
                    </div>
                    <div className="field-group">
                        <label className="field-label">Username</label>
                        <div className="field-input-wrapper">
                            <div className="field-icon"><MailIcon /></div>
                            <input type="email" className="field-input with-icon" placeholder="email@format.com" />
                        </div>
                    </div>
                    <div className="field-group">
                        <label className="field-label">Date of Birth</label>
                        <div className="field-input-wrapper">
                            <div className="field-icon"><CalendarIcon /></div>
                            <input type="date" className="field-input with-icon" />
                        </div>
                    </div>
                    <div className="field-group">
                        <label className="field-label">Religion</label>
                        <select className="field-input field-select">
                            <option value="">Select Religion</option>
                            <option value="islam">Islam</option>
                            <option value="christianity">Christianity</option>
                            <option value="hinduism">Hinduism</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                    <div className="field-group">
                        <label className="field-label">Place of Birth City</label>
                        <select className="field-input field-select">
                            <option value="">Select City</option>
                            <option value="sialkot">Sialkot</option>
                            <option value="lahore">Lahore</option>
                            <option value="islamabad">Islamabad</option>
                        </select>
                    </div>
                    <div className="field-group">
                        <label className="field-label">Cell Phone</label>
                        <div className="field-input-wrapper">
                            <div className="field-icon"><PhoneIcon /></div>
                            <input type="number" className="field-input with-icon" placeholder="03000000000" />
                        </div>
                    </div>
                    <div className="field-group">
                        <label className="field-label">Any Disability</label>
                        <div className="toggle-switch-wrapper">
                            <span className="toggle-label">No</span>
                            <label className="toggle-switch">
                                <input type="checkbox" className="toggle-input" checked={disability} onChange={(e) => setDisability(e.target.checked)} />
                                <span className="toggle-slider"></span>
                            </label>
                            <span className="toggle-label" style={{ color: disability ? '#3B5BDB' : '#4b5563' }}>Yes</span>
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div className="column">
                    <div className="field-group">
                        <label className="field-label">Last Name</label>
                        <div className="field-input-wrapper">
                            <input type="text" className="field-input" placeholder="Last Name" />
                        </div>
                    </div>
                    <div className="field-group">
                        <label className="field-label">Gender</label>
                        <select className="field-input field-select">
                            <option value="">Select Gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                    <div className="field-group">
                        <label className="field-label">CNIC</label>
                        <div className="field-input-wrapper">
                            <input type="number" className="field-input" placeholder="1234512345671" />
                        </div>
                    </div>
                    <div className="field-group">
                        <label className="field-label">Marital Status</label>
                        <select className="field-input field-select">
                            <option value="">Select Status</option>
                            <option value="single">Single</option>
                            <option value="married">Married</option>
                        </select>
                    </div>
                    <div className="field-group">
                        <label className="field-label">Nationality</label>
                        <select className="field-input field-select">
                            <option value="">Select Nationality</option>
                            <option value="pakistani">Pakistani</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                    <div className="field-group">
                        <label className="field-label">Landline <span style={{ fontWeight: 'normal', color: '#9ca3af', fontSize: '0.8rem' }}>(Optional)</span></label>
                        <div className="field-input-wrapper">
                            <div className="field-icon"><PhoneIcon /></div>
                            <input type="text" className="field-input with-icon" placeholder="052-1234567" />
                        </div>
                    </div>
                    <div className="field-group">
                        <label className="field-label">Email</label>
                        <div className="field-input-wrapper">
                            <div className="field-icon"><MailIcon /></div>
                            <input type="email" className="field-input with-icon" placeholder="email@format.com" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="form-actions">
                <button className="btn-verify" onClick={() => alert("Verification code sent to your mobile!")}>Verify Phone Number</button>
                <button className="btn-update" onClick={handleUpdate}>Update</button>
            </div>
        </div>
    );
};

/* ═══════════════════════════════════════════════
   TAB 2 — Residence Details
   ═══════════════════════════════════════════════ */
const ResidenceDetailsTab = () => {
    const [sameAsPermanent, setSameAsPermanent] = useState(false);
    return (
        <div className="tab-content-area fade-in">
            {/* Permanent Address */}
            <div className="form-card">
                <div className="section-header">
                    <div className="section-header-icon"><HomeIcon /></div>
                    <h2 className="section-title">Permanent Address</h2>
                </div>
                <AddressFields prefix="perm-" />
            </div>

            {/* Temporary Address */}
            <div className="form-card">
                <div className="section-header">
                    <div className="section-header-icon"><MapPinIcon /></div>
                    <h2 className="section-title">Temporary Address</h2>
                </div>

                <div className="toggle-row">
                    <span className="toggle-row-label">Same as permanent address?</span>
                    <div className="toggle-switch-wrapper compact">
                        <span className="toggle-label">No</span>
                        <label className="toggle-switch">
                            <input type="checkbox" className="toggle-input" checked={sameAsPermanent} onChange={(e) => setSameAsPermanent(e.target.checked)} />
                            <span className="toggle-slider"></span>
                        </label>
                        <span className="toggle-label" style={{ color: sameAsPermanent ? '#3B5BDB' : '#4b5563' }}>Yes</span>
                    </div>
                </div>

                {sameAsPermanent ? (
                    <div className="same-address-notice">
                        <MapPinIcon />
                        <span>Temporary address will be copied from permanent address.</span>
                    </div>
                ) : (
                    <AddressFields prefix="temp-" />
                )}
            </div>

            <div className="form-actions">
                <button className="btn-update" onClick={() => alert("Residence details updated successfully!")}>Update</button>
            </div>
        </div>
    );
};

/* ═══════════════════════════════════════════════
   TAB 3 — Emergency Contact
   ═══════════════════════════════════════════════ */
const EmergencyContactTab = () => {
    const [sameAsApplicant, setSameAsApplicant] = useState(false);
    return (
        <div className="tab-content-area fade-in">
            {/* Personal Detail */}
            <div className="form-card">
                <div className="section-header">
                    <div className="section-header-icon"><UserIcon /></div>
                    <h2 className="section-title">Personal Detail</h2>
                </div>
                <div className="two-column-grid">
                    <div className="field-group">
                        <label className="field-label">Name <span className="required">*</span></label>
                        <div className="field-input-wrapper">
                            <div className="field-icon"><UserIcon /></div>
                            <input type="text" className="field-input with-icon" placeholder="Full Name" />
                        </div>
                    </div>
                    <div className="field-group">
                        <label className="field-label">Pick a Relation <span className="required">*</span></label>
                        <select className="field-input field-select">
                            <option value="">Select Relation</option>
                            <option value="father">Father</option>
                            <option value="mother">Mother</option>
                            <option value="brother">Brother</option>
                            <option value="sister">Sister</option>
                            <option value="uncle">Uncle</option>
                            <option value="aunt">Aunt</option>
                            <option value="spouse">Spouse</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Contact Detail */}
            <div className="form-card">
                <div className="section-header">
                    <div className="section-header-icon"><PhoneIcon /></div>
                    <h2 className="section-title">Contact Detail</h2>
                </div>
                <div className="two-column-grid">
                    <div className="field-group">
                        <label className="field-label">Phone Number <span className="required">*</span></label>
                        <div className="field-input-wrapper">
                            <div className="field-icon"><PhoneIcon /></div>
                            <input type="tel" className="field-input with-icon" placeholder="03001234567" />
                        </div>
                    </div>
                    <div className="field-group">
                        <label className="field-label">Landline <span style={{ fontWeight: 'normal', color: '#9ca3af', fontSize: '0.8rem' }}>(Optional)</span></label>
                        <div className="field-input-wrapper">
                            <div className="field-icon"><PhoneIcon /></div>
                            <input type="text" className="field-input with-icon" placeholder="052-1234567" />
                        </div>
                    </div>
                </div>
                <div className="field-group" style={{ maxWidth: 'calc(50% - 12px)' }}>
                    <label className="field-label">Email</label>
                    <div className="field-input-wrapper">
                        <div className="field-icon"><MailIcon /></div>
                        <input type="email" className="field-input with-icon" placeholder="email@format.com" />
                    </div>
                </div>
            </div>

            {/* Address */}
            <div className="form-card">
                <div className="section-header">
                    <div className="section-header-icon"><MapPinIcon /></div>
                    <h2 className="section-title">Address</h2>
                </div>

                <div className="toggle-row">
                    <span className="toggle-row-label">Same as applicant's permanent address?</span>
                    <div className="toggle-switch-wrapper compact">
                        <span className="toggle-label">No</span>
                        <label className="toggle-switch">
                            <input type="checkbox" className="toggle-input" checked={sameAsApplicant} onChange={(e) => setSameAsApplicant(e.target.checked)} />
                            <span className="toggle-slider"></span>
                        </label>
                        <span className="toggle-label" style={{ color: sameAsApplicant ? '#3B5BDB' : '#4b5563' }}>Yes</span>
                    </div>
                </div>

                {sameAsApplicant ? (
                    <div className="same-address-notice">
                        <MapPinIcon />
                        <span>Address will be copied from applicant's permanent address.</span>
                    </div>
                ) : (
                    <AddressFields prefix="emerg-" />
                )}
            </div>

            <div className="form-actions">
                <button className="btn-save" onClick={() => alert("Emergency contact saved successfully!")}>Save</button>
            </div>
        </div>
    );
};

/* ═══════════════════════════════════════════════
   TAB 4 — Guardian Details
   ═══════════════════════════════════════════════ */
const GuardianDetailsTab = () => {
    const [sameAsApplicant, setSameAsApplicant] = useState(false);
    return (
        <div className="tab-content-area fade-in">
            {/* Guardian Personal Info */}
            <div className="form-card">
                <div className="section-header">
                    <div className="section-header-icon"><ShieldIcon /></div>
                    <h2 className="section-title">Guardian Information</h2>
                </div>
                <div className="two-column-grid">
                    <div className="field-group">
                        <label className="field-label">Guardian Name <span className="required">*</span></label>
                        <div className="field-input-wrapper">
                            <div className="field-icon"><UserIcon /></div>
                            <input type="text" className="field-input with-icon" placeholder="Full Name" />
                        </div>
                    </div>
                    <div className="field-group">
                        <label className="field-label">Relation <span className="required">*</span></label>
                        <select className="field-input field-select">
                            <option value="">Select Relation</option>
                            <option value="father">Father</option>
                            <option value="mother">Mother</option>
                            <option value="brother">Brother</option>
                            <option value="uncle">Uncle</option>
                            <option value="guardian">Legal Guardian</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                </div>
                <div className="two-column-grid">
                    <div className="field-group">
                        <label className="field-label">CNIC <span className="required">*</span></label>
                        <div className="field-input-wrapper">
                            <input type="text" className="field-input" placeholder="0000000000000" />
                        </div>
                    </div>
                    <div className="field-group">
                        <label className="field-label">Occupation</label>
                        <div className="field-input-wrapper">
                            <input type="text" className="field-input" placeholder="e.g. Business, Govt. Service" />
                        </div>
                    </div>
                </div>
                <div className="two-column-grid">
                    <div className="field-group">
                        <label className="field-label">Monthly Income</label>
                        <div className="field-input-wrapper">
                            <input type="number" className="field-input" placeholder="e.g. 50000" />
                        </div>
                    </div>
                    <div className="field-group">
                        <label className="field-label">Education Level</label>
                        <select className="field-input field-select">
                            <option value="">Select Level</option>
                            <option value="matric">Matric</option>
                            <option value="intermediate">Intermediate</option>
                            <option value="bachelors">Bachelors</option>
                            <option value="masters">Masters</option>
                            <option value="phd">PhD</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Guardian Contact */}
            <div className="form-card">
                <div className="section-header">
                    <div className="section-header-icon"><PhoneIcon /></div>
                    <h2 className="section-title">Contact Details</h2>
                </div>
                <div className="two-column-grid">
                    <div className="field-group">
                        <label className="field-label">Phone Number <span className="required">*</span></label>
                        <div className="field-input-wrapper">
                            <div className="field-icon"><PhoneIcon /></div>
                            <input type="tel" className="field-input with-icon" placeholder="03001234567" />
                        </div>
                    </div>
                    <div className="field-group">
                        <label className="field-label">Email <span style={{ fontWeight: 'normal', color: '#9ca3af', fontSize: '0.8rem' }}>(Optional)</span></label>
                        <div className="field-input-wrapper">
                            <div className="field-icon"><MailIcon /></div>
                            <input type="email" className="field-input with-icon" placeholder="email@format.com" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Guardian Address */}
            <div className="form-card">
                <div className="section-header">
                    <div className="section-header-icon"><HomeIcon /></div>
                    <h2 className="section-title">Guardian Address</h2>
                </div>

                <div className="toggle-row">
                    <span className="toggle-row-label">Same as applicant's permanent address?</span>
                    <div className="toggle-switch-wrapper compact">
                        <span className="toggle-label">No</span>
                        <label className="toggle-switch">
                            <input type="checkbox" className="toggle-input" checked={sameAsApplicant} onChange={(e) => setSameAsApplicant(e.target.checked)} />
                            <span className="toggle-slider"></span>
                        </label>
                        <span className="toggle-label" style={{ color: sameAsApplicant ? '#3B5BDB' : '#4b5563' }}>Yes</span>
                    </div>
                </div>

                {sameAsApplicant ? (
                    <div className="same-address-notice">
                        <MapPinIcon />
                        <span>Address will be copied from applicant's permanent address.</span>
                    </div>
                ) : (
                    <AddressFields prefix="guard-" />
                )}
            </div>

            <div className="form-actions">
                <button className="btn-save" onClick={() => alert("Guardian details saved successfully!")}>Save</button>
            </div>
        </div>
    );
};

/* ═══════════════════════════════════════════════
   MAIN DASHBOARD
   ═══════════════════════════════════════════════ */
const Dashboard = ({ setView, user }) => {
    const [activeTab, setActiveTab] = useState('personal');
    const [currentPage, setCurrentPage] = useState('home');
    const [profileOpen, setProfileOpen] = useState(false);
    const [admissionOpen, setAdmissionOpen] = useState(true);
    const [studentInfo] = useState(user || { id: 'MJ8012002', name: 'Student Applicant' });

    const handleLogout = (e) => {
        e.preventDefault();
        setView('landing');
    };

    /* Map each tab value to a label for the breadcrumb */
    const tabLabels = {
        personal: 'PERSONAL DETAILS',
        residence: 'RESIDENCE DETAILS',
        emergency: 'EMERGENCY CONTACT',
        guardian: 'GUARDIAN DETAILS',
    };

    /* Render only the active tab */
    const renderActiveTab = () => {
        switch (activeTab) {
            case 'personal':  return <PersonalDetailsTab />;
            case 'residence': return <ResidenceDetailsTab />;
            case 'emergency': return <EmergencyContactTab />;
            case 'guardian':  return <GuardianDetailsTab />;
            default:          return <PersonalDetailsTab />;
        }
    };

    return (
        <div className="dashboard-layout fade-in">
            {/* ── Sidebar ── */}
            <aside className="dashboard-sidebar">
                <div className="sidebar-user-card compact-card">
                    <img src="/student-avatar.jpg" alt="Student" className="sidebar-avatar-compact" onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${studentInfo.name}&background=3B5BDB&color=fff`; }} />
                    <div className="sidebar-user-info">
                        <div className="sidebar-user-id-compact">{studentInfo.name}</div>
                        <div className="sidebar-user-role-compact">Student Applicant</div>
                    </div>
                </div>

                <nav className="sidebar-nav">
                    <a className={`sidebar-link ${currentPage === 'home' ? 'active' : ''}`} onClick={() => setCurrentPage('home')} style={{ cursor: 'pointer' }}>
                        <span className="sidebar-link-icon"><LayoutDashboardIcon /></span>
                        Dashboard
                    </a>
                    <a className={`sidebar-link ${currentPage === 'profile' ? 'active' : ''}`} onClick={() => setCurrentPage('profile')} style={{ cursor: 'pointer' }}>
                        <span className="sidebar-link-icon"><UserIcon /></span>
                        Complete Profile
                    </a>
                    <a className={`sidebar-link dropdown-link ${['personal-docs','academic-info','add-academic'].includes(currentPage) ? 'active' : ''}`} onClick={() => setAdmissionOpen(!admissionOpen)} style={{ cursor: 'pointer' }}>
                        <span className="sidebar-link-icon"><FileTextIcon /></span>
                        <span className="sidebar-text-clamp">Admission Management</span>
                        <span className={`sidebar-link-arrow ${admissionOpen ? 'open' : ''}`}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"></polyline></svg></span>
                    </a>
                    {admissionOpen && (
                        <div className="sidebar-submenu">
                            <a className={`sidebar-sublink ${currentPage === 'personal-docs' ? 'active' : ''}`} onClick={() => setCurrentPage('personal-docs')} style={{ cursor: 'pointer' }}>Personal Documents</a>
                            <a className={`sidebar-sublink ${currentPage === 'academic-info' || currentPage === 'add-academic' ? 'active' : ''}`} onClick={() => setCurrentPage('academic-info')} style={{ cursor: 'pointer' }}>Academic Information</a>
                            <a className={`sidebar-sublink ${currentPage === 'application-list' ? 'active' : ''}`} onClick={() => setCurrentPage('application-list')} style={{ cursor: 'pointer' }}>Application List</a>
                            <a className={`sidebar-sublink ${currentPage === 'application-form' ? 'active' : ''}`} onClick={() => setCurrentPage('application-form')} style={{ cursor: 'pointer' }}>Application</a>
                        </div>
                    )}
                </nav>
            </aside>

            {/* ── Main Content ── */}
            <main className="dashboard-main">
                {/* Header */}
                <header className="dashboard-header">
                    <div className="header-left" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div className="header-logo-icon" style={{ display: 'flex', alignItems: 'center' }}>
                            <img src="../Campus 360 image.png/campus 360 image.png" alt="Campus 360" style={{ height: '36px', objectFit: 'contain' }} />
                        </div>
                        <div className="header-logo-text" style={{ fontWeight: '700', fontSize: '1.25rem', color: '#1e293b', letterSpacing: '-0.5px' }}>
                            Campus 360
                        </div>
                    </div>
                    <div className="header-center">
                        <div className="search-bar">
                            <span style={{ color: '#9ca3af', display: 'flex' }}><SearchIcon /></span>
                            <input type="text" placeholder="Search..." className="search-input" />
                        </div>
                    </div>
                    <div className="header-right">
                        <button className="dropdown-arrow-btn" style={{ background: 'none', border: 'none', color: '#6b7280', cursor: 'pointer', marginRight: '20px', display: 'flex', alignItems: 'center' }}>
                            <MenuIcon />
                        </button>
                        <div className="header-profile" onClick={() => setProfileOpen(!profileOpen)}>
                            <img src="/student-avatar.jpg" alt={studentInfo.name} title={studentInfo.name} className="header-avatar" onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${studentInfo.name}&background=3B5BDB&color=fff`; }} />
                            <div className={`dropdown-menu ${profileOpen ? 'show' : ''}`}>
                                <a href="#" className="dropdown-item" onClick={(e) => { e.preventDefault(); setCurrentPage('profile'); setProfileOpen(false); }}><UserIcon /> Profile</a>
                                <div className="dropdown-divider"></div>
                                <a href="#" onClick={handleLogout} className="dropdown-item text-danger"><LogOutIcon /> Logout</a>
                            </div>
                        </div>
                        <button className="dropdown-arrow-btn" style={{ background: 'none', border: 'none', color: '#6b7280', cursor: 'pointer', marginLeft: '8px', display: 'flex', alignItems: 'center' }}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
                        </button>
                    </div>
                </header>

                {/* Content Area */}
                <div className="dashboard-content-wrapper">
                    {currentPage === 'home' && <DashboardHomePage onNavigate={(p) => setCurrentPage(p)} studentInfo={studentInfo} />}
                    {currentPage === 'profile' && (
                        <>
                            <div className="page-header-minimal">
                                <div className="breadcrumb-minimal">DASHBOARD &nbsp;&gt;&nbsp; USER MANAGEMENT &nbsp;&gt;&nbsp; {tabLabels[activeTab]}</div>
                                <h1 className="page-title-minimal">Complete Profile</h1>
                            </div>
                            <div className="step-navigation">
                                <div className={`step-item ${activeTab === 'personal' ? 'active' : ''}`} onClick={() => setActiveTab('personal')}>
                                    <div className="step-icon-wrapper"><UserIcon /></div>
                                    <span className="step-label">Personal Details</span>
                                </div>
                                <div className="step-connector"></div>
                                <div className={`step-item ${activeTab === 'residence' ? 'active' : ''}`} onClick={() => setActiveTab('residence')}>
                                    <div className="step-icon-wrapper"><MapPinIcon /></div>
                                    <span className="step-label">Residence Details</span>
                                </div>
                                <div className="step-connector"></div>
                                <div className={`step-item ${activeTab === 'emergency' ? 'active' : ''}`} onClick={() => setActiveTab('emergency')}>
                                    <div className="step-icon-wrapper"><PhoneIcon /></div>
                                    <span className="step-label">Emergency Contact</span>
                                </div>
                                <div className="step-connector"></div>
                                <div className={`step-item ${activeTab === 'guardian' ? 'active' : ''}`} onClick={() => setActiveTab('guardian')}>
                                    <div className="step-icon-wrapper"><ShieldIcon /></div>
                                    <span className="step-label">Guardian Details</span>
                                </div>
                            </div>
                            {renderActiveTab()}
                        </>
                    )}
                    {currentPage === 'personal-docs' && <PersonalDocumentsPage />}
                    {currentPage === 'academic-info' && <AcademicInformationPage onAddClick={() => setCurrentPage('add-academic')} />}
                    {currentPage === 'add-academic' && <AddAcademicInfoPage onCancel={() => setCurrentPage('academic-info')} />}
                    {currentPage === 'application-list' && (
                        <AdmissionListingPage onCreateNew={() => setCurrentPage('application-form')} />
                    )}
                    {currentPage === 'application-form' && (
                        <AdmissionFormPage onCancel={() => setCurrentPage('application-list')} />
                    )}
                    {currentPage === 'change-password' && <ChangePasswordPage />}
                </div>

                {/* Footer */}
                <footer className="dashboard-footer">
                    <div>2026 &copy; Campus 360. All rights reserved.</div>
                    <div>Developed by Campus 360 Group</div>
                </footer>
            </main>
        </div>
    );
};

export default Dashboard;
