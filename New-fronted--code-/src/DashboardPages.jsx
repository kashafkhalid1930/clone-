import React, { useState, useRef } from 'react';

/* ── Icons ── */
const Icon = ({ path, fill = "none", size = 20 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{path}</svg>
);
const UploadIcon = () => <Icon path={<><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></>} />;
const FileIcon = () => <Icon path={<><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></>} />;
const PlusIcon = () => <Icon path={<><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>} />;
const SearchIcon = () => <Icon path={<><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>} />;
const TrashIcon = () => <Icon path={<><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></>} size={16} />;
const XIcon = () => <Icon path={<><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>} size={16} />;
const InfoIcon = () => <Icon path={<><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></>} size={16} />;
const CheckIcon = () => <Icon path={<><polyline points="20 6 9 17 4 12"/></>} size={18} />;
const AlertCircleIcon = () => <Icon path={<><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></>} size={18} />;
const ArrowRightIcon = () => <Icon path={<><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></>} size={18} />;
const BellIcon = () => <Icon path={<><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></>} size={20} />;
const ClipboardIcon = () => <Icon path={<><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></>} size={20} />;
const UserIcon = ({ size = 20 }) => <Icon path={<><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></>} size={size} />;
const BookIcon = ({ size = 20 }) => <Icon path={<><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></>} size={size} />;

/* ═══════════════════════════════════════════════
   PAGE: Personal Documents
   ═══════════════════════════════════════════════ */
export const PersonalDocumentsPage = () => {
    const [documents, setDocuments] = useState([]);
    const [dragActive, setDragActive] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const fileInputRef = useRef(null);

    const handleDrag = (e) => { e.preventDefault(); e.stopPropagation(); setDragActive(e.type === 'dragenter' || e.type === 'dragover'); };
    const handleDrop = (e) => { e.preventDefault(); setDragActive(false); if (e.dataTransfer.files[0]) setSelectedFile(e.dataTransfer.files[0]); };
    const handleFile = (e) => { if (e.target.files[0]) setSelectedFile(e.target.files[0]); };

    const handleSave = () => {
        if (!selectedFile) return;
        const title = document.getElementById('doc-title')?.value || 'Untitled';
        const type = document.getElementById('doc-type')?.value || 'Other';
        const desc = document.getElementById('doc-desc')?.value || '';
        if (documents.length >= 4) return alert('Maximum 4 documents allowed.');
        if (selectedFile.size > 1048576) return alert('File size must be ≤ 1 MB.');
        
        setDocuments([...documents, { title, type, desc, status: 'Pending', fileName: selectedFile.name }]);
        alert("Document uploaded and saved successfully!");
        setSelectedFile(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handleRemove = (i) => setDocuments(documents.filter((_, idx) => idx !== i));

    return (
        <div className="page-container fade-in">
            <div className="page-header-minimal">
                <div className="breadcrumb-minimal">DASHBOARD &gt; ADMISSION MANAGEMENT &gt; PERSONAL DOCUMENTS</div>
                <h1 className="page-title-minimal">Personal Documents</h1>
            </div>

            {/* Instructions */}
            <div className="info-banner">
                <InfoIcon />
                <div>
                    <strong>Instructions:</strong>
                    <ul className="info-list">
                        <li>Attach front and back side of each document</li>
                        <li>Maximum 4 documents allowed</li>
                        <li>Each file size must be ≤ 1 MB</li>
                    </ul>
                </div>
            </div>

            {/* Upload Form */}
            <div className="form-card">
                <div className="section-header">
                    <div className="section-header-icon"><FileIcon /></div>
                    <h2 className="section-title">Upload Document</h2>
                </div>

                <div className="two-column-grid">
                    <div className="field-group">
                        <label className="field-label">Document Title <span className="required">*</span></label>
                        <select className="field-input field-select" id="doc-title">
                            <option value="">Select Title</option>
                            <option value="CNIC Front">CNIC Front</option>
                            <option value="CNIC Back">CNIC Back</option>
                            <option value="Passport">Passport</option>
                            <option value="Domicile">Domicile</option>
                            <option value="Photograph">Photograph</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div className="field-group">
                        <label className="field-label">Document Type <span className="required">*</span></label>
                        <select className="field-input field-select" id="doc-type">
                            <option value="">Select Type</option>
                            <option value="Identity">Identity</option>
                            <option value="Educational">Educational</option>
                            <option value="Financial">Financial</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                </div>

                <div className="field-group">
                    <label className="field-label">Description</label>
                    <textarea className="field-input field-textarea" id="doc-desc" placeholder="Brief description of the document" rows="2"></textarea>
                </div>

                <div className="field-group">
                    <label className="field-label">File Upload</label>
                    <div className={`file-drop-zone ${dragActive ? 'drag-active' : ''} ${selectedFile ? 'has-file' : ''}`}
                        onDragEnter={handleDrag} onDragOver={handleDrag} onDragLeave={handleDrag} onDrop={handleDrop}
                        onClick={() => fileInputRef.current?.click()}>
                        <input type="file" ref={fileInputRef} onChange={handleFile} style={{ display: 'none' }} accept=".pdf,.jpg,.jpeg,.png" />
                        {selectedFile ? (
                            <div className="file-selected">
                                <FileIcon />
                                <span>{selectedFile.name}</span>
                                <button className="file-remove-btn" onClick={(e) => { e.stopPropagation(); setSelectedFile(null); }}><XIcon /></button>
                            </div>
                        ) : (
                            <div className="file-drop-content">
                                <UploadIcon />
                                <p><strong>Click to upload</strong> or drag and drop</p>
                                <span className="file-hint">PDF, JPG, PNG (max 1 MB)</span>
                            </div>
                        )}
                    </div>
                </div>

                <div className="form-actions">
                    <button className="btn-verify" onClick={() => { setSelectedFile(null); }}>Cancel</button>
                    <button className="btn-save" onClick={handleSave}>Save</button>
                </div>
            </div>

            {/* Documents Table */}
            <div className="form-card">
                <div className="section-header">
                    <div className="section-header-icon"><FileIcon /></div>
                    <h2 className="section-title">Uploaded Documents ({documents.length}/4)</h2>
                </div>
                <div className="data-table-wrapper">
                    <table className="data-table">
                        <thead>
                            <tr><th>Title</th><th>Type</th><th>Description</th><th>Status</th><th>Action</th></tr>
                        </thead>
                        <tbody>
                            {documents.length === 0 ? (
                                <tr><td colSpan="5" className="empty-row">No record found</td></tr>
                            ) : documents.map((doc, i) => (
                                <tr key={i}>
                                    <td>{doc.title}</td><td>{doc.type}</td><td>{doc.desc || '—'}</td>
                                    <td><span className="status-badge pending">{doc.status}</span></td>
                                    <td><button className="action-btn danger" onClick={() => handleRemove(i)}><TrashIcon /></button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

/* ═══════════════════════════════════════════════
   PAGE: Academic Information (List)
   ═══════════════════════════════════════════════ */
export const AcademicInformationPage = ({ onAddClick }) => {
    const [search, setSearch] = useState('');
    const [records] = useState([]);

    return (
        <div className="page-container fade-in">
            <div className="page-header-minimal">
                <div className="breadcrumb-minimal">DASHBOARD &gt; ADMISSION MANAGEMENT &gt; ACADEMIC INFORMATION</div>
                <h1 className="page-title-minimal">Academic Information</h1>
            </div>

            <div className="form-card">
                <div className="table-toolbar">
                    <div className="search-bar table-search">
                        <span style={{ color: '#9ca3af', display: 'flex' }}><SearchIcon /></span>
                        <input type="text" placeholder="Search records..." className="search-input" value={search} onChange={(e) => setSearch(e.target.value)} />
                    </div>
                    <button className="btn-add" onClick={onAddClick}><PlusIcon /> <span>ADD</span></button>
                </div>

                <div className="data-table-wrapper">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Sr#</th><th>Issuing Authority</th><th>Institute</th><th>Qualification</th>
                                <th>Marks/CGPA</th><th>Obtained</th><th>Total</th>
                                <th>Start Year</th><th>End Year</th><th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {records.length === 0 ? (
                                <tr><td colSpan="10" className="empty-row">No record found</td></tr>
                            ) : records.map((r, i) => (
                                <tr key={i}>
                                    <td>{i + 1}</td><td>{r.authority}</td><td>{r.institute}</td><td>{r.qualification}</td>
                                    <td>{r.gradingSystem}</td><td>{r.obtained}</td><td>{r.total}</td>
                                    <td>{r.startYear}</td><td>{r.endYear}</td>
                                    <td><span className="status-badge pending">Pending</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {records.length > 0 && (
                    <div className="table-pagination">
                        <span className="pagination-info">Showing 1 to {records.length} of {records.length} entries</span>
                        <div className="pagination-controls">
                            <button className="pagination-btn" disabled>Previous</button>
                            <button className="pagination-btn active">1</button>
                            <button className="pagination-btn" disabled>Next</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

/* ═══════════════════════════════════════════════
   PAGE: Add Academic Information (Form)
   ═══════════════════════════════════════════════ */
export const AddAcademicInfoPage = ({ onCancel }) => {
    const [gradingSystem, setGradingSystem] = useState('marks');
    const [uploadedDocs, setUploadedDocs] = useState([]);
    const [selectedFile, setSelectedFile] = useState(null);
    const [dragActive, setDragActive] = useState(false);
    const fileRef = useRef(null);

    const handleDrag = (e) => { e.preventDefault(); e.stopPropagation(); setDragActive(e.type === 'dragenter' || e.type === 'dragover'); };
    const handleDrop = (e) => { e.preventDefault(); setDragActive(false); if (e.dataTransfer.files[0]) setSelectedFile(e.dataTransfer.files[0]); };

    const handleAddDoc = () => {
        if (!selectedFile) return;
        const title = document.getElementById('acad-doc-title')?.value || 'Untitled';
        if (uploadedDocs.length >= 4) return alert('Maximum 4 documents allowed.');
        if (selectedFile.size > 1048576) return alert('File size must be ≤ 1 MB.');
        setUploadedDocs([...uploadedDocs, { title, fileName: selectedFile.name }]);
        setSelectedFile(null);
        if (fileRef.current) fileRef.current.value = '';
    };

    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 30 }, (_, i) => currentYear - i);

    return (
        <div className="page-container fade-in">
            <div className="page-header-minimal">
                <div className="breadcrumb-minimal">DASHBOARD &gt; ACADEMIC INFORMATION &gt; ADD NEW</div>
                <h1 className="page-title-minimal">Add Academic Information</h1>
            </div>

            {/* Academic Form */}
            <div className="form-card">
                <div className="section-header">
                    <div className="section-header-icon"><FileIcon /></div>
                    <h2 className="section-title">Academic Details</h2>
                </div>

                <div className="two-column-grid">
                    <div className="field-group">
                        <label className="field-label">Issuing Authority (Board/University) <span className="required">*</span></label>
                        <select className="field-input field-select">
                            <option value="">Select Authority</option>
                            <option value="bise-gujranwala">BISE Gujranwala</option>
                            <option value="bise-lahore">BISE Lahore</option>
                            <option value="punjab-university">Punjab University</option>
                            <option value="hec">HEC</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                    <div className="field-group">
                        <label className="field-label">Qualification Level <span className="required">*</span></label>
                        <select className="field-input field-select">
                            <option value="">Select Level</option>
                            <option value="matric">Matric / O-Level</option>
                            <option value="inter">Intermediate / A-Level</option>
                            <option value="bachelors">Bachelors</option>
                            <option value="masters">Masters</option>
                            <option value="phd">PhD</option>
                        </select>
                    </div>
                </div>

                <div className="two-column-grid">
                    <div className="field-group">
                        <label className="field-label">Qualification Category</label>
                        <select className="field-input field-select">
                            <option value="">Select Category</option>
                            <option value="science">Science</option>
                            <option value="arts">Arts</option>
                            <option value="commerce">Commerce</option>
                            <option value="computer-science">Computer Science</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                    <div className="field-group">
                        <label className="field-label">Qualification <span className="required">*</span></label>
                        <input type="text" className="field-input" placeholder="e.g. BSc Computer Science" />
                    </div>
                </div>

                <div className="two-column-grid">
                    <div className="field-group">
                        <label className="field-label">Roll No.</label>
                        <input type="text" className="field-input" placeholder="Enter Roll No." />
                    </div>
                    <div className="field-group">
                        <label className="field-label">Registration / Enrollment No.</label>
                        <input type="text" className="field-input" placeholder="Enter Registration No." />
                    </div>
                </div>

                <div className="field-group">
                    <label className="field-label">Institute <span className="required">*</span></label>
                    <input type="text" className="field-input" placeholder="Enter Institute Name" />
                </div>

                <div className="two-column-grid">
                    <div className="field-group">
                        <label className="field-label">Start Year <span className="required">*</span></label>
                        <select className="field-input field-select">
                            <option value="">Select Year</option>
                            {years.map(y => <option key={y} value={y}>{y}</option>)}
                        </select>
                    </div>
                    <div className="field-group">
                        <label className="field-label">End Year <span className="required">*</span></label>
                        <select className="field-input field-select">
                            <option value="">Select Year</option>
                            {years.map(y => <option key={y} value={y}>{y}</option>)}
                        </select>
                    </div>
                </div>

                {/* Grading System */}
                <div className="field-group">
                    <label className="field-label">Grading System <span className="required">*</span></label>
                    <div className="radio-group">
                        <label className={`radio-card ${gradingSystem === 'marks' ? 'selected' : ''}`}>
                            <input type="radio" name="grading" value="marks" checked={gradingSystem === 'marks'} onChange={() => setGradingSystem('marks')} />
                            <span>Marks</span>
                        </label>
                        <label className={`radio-card ${gradingSystem === 'cgpa' ? 'selected' : ''}`}>
                            <input type="radio" name="grading" value="cgpa" checked={gradingSystem === 'cgpa'} onChange={() => setGradingSystem('cgpa')} />
                            <span>CGPA</span>
                        </label>
                    </div>
                </div>

                <div className="two-column-grid">
                    <div className="field-group">
                        <label className="field-label">{gradingSystem === 'marks' ? 'Obtained Marks' : 'Obtained CGPA'} <span className="required">*</span></label>
                        <input type="number" className="field-input" placeholder={gradingSystem === 'marks' ? 'e.g. 950' : 'e.g. 3.5'} />
                    </div>
                    <div className="field-group">
                        <label className="field-label">{gradingSystem === 'marks' ? 'Total Marks' : 'Total CGPA'} <span className="required">*</span></label>
                        <input type="number" className="field-input" placeholder={gradingSystem === 'marks' ? 'e.g. 1100' : 'e.g. 4.0'} />
                    </div>
                </div>
            </div>

            {/* Document Upload */}
            <div className="form-card">
                <div className="section-header">
                    <div className="section-header-icon"><UploadIcon /></div>
                    <h2 className="section-title">Document Upload</h2>
                </div>

                <div className="info-banner compact">
                    <InfoIcon />
                    <span>Max 4 documents, each ≤ 1 MB. Accepted: PDF, JPG, PNG</span>
                </div>

                <div className="field-group">
                    <label className="field-label">Document Title</label>
                    <select className="field-input field-select" id="acad-doc-title" style={{ maxWidth: '50%' }}>
                        <option value="">Select Title</option>
                        <option value="Marksheet">Marksheet</option>
                        <option value="Certificate">Certificate</option>
                        <option value="Transcript">Transcript</option>
                        <option value="Other">Other</option>
                    </select>
                </div>

                <div className={`file-drop-zone ${dragActive ? 'drag-active' : ''} ${selectedFile ? 'has-file' : ''}`}
                    onDragEnter={handleDrag} onDragOver={handleDrag} onDragLeave={handleDrag} onDrop={handleDrop}
                    onClick={() => fileRef.current?.click()}>
                    <input type="file" ref={fileRef} onChange={(e) => { if (e.target.files[0]) setSelectedFile(e.target.files[0]); }} style={{ display: 'none' }} accept=".pdf,.jpg,.jpeg,.png" />
                    {selectedFile ? (
                        <div className="file-selected">
                            <FileIcon /><span>{selectedFile.name}</span>
                            <button className="file-remove-btn" onClick={(e) => { e.stopPropagation(); setSelectedFile(null); }}><XIcon /></button>
                        </div>
                    ) : (
                        <div className="file-drop-content"><UploadIcon /><p><strong>Click to upload</strong> or drag and drop</p><span className="file-hint">PDF, JPG, PNG (max 1 MB)</span></div>
                    )}
                </div>

                <div style={{ marginTop: '12px' }}>
                    <button className="btn-add small" onClick={handleAddDoc}><PlusIcon /> ADD</button>
                </div>

                {/* Uploaded docs table */}
                <div className="data-table-wrapper" style={{ marginTop: '16px' }}>
                    <table className="data-table">
                        <thead><tr><th>Title</th><th>File Name</th><th>Action</th></tr></thead>
                        <tbody>
                            {uploadedDocs.length === 0 ? (
                                <tr><td colSpan="3" className="empty-row">No record found</td></tr>
                            ) : uploadedDocs.map((d, i) => (
                                <tr key={i}><td>{d.title}</td><td>{d.fileName}</td>
                                    <td><button className="action-btn danger" onClick={() => setUploadedDocs(uploadedDocs.filter((_, idx) => idx !== i))}><TrashIcon /></button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="form-actions">
                <button className="btn-verify" onClick={onCancel}>Cancel</button>
                <button className="btn-save" onClick={() => { alert("Academic information saved successfully!"); onCancel(); }}>Save</button>
            </div>
        </div>
    );
};
/* ═══════════════════════════════════════════════
   PAGE: Admission Listing
   ═══════════════════════════════════════════════ */
export const AdmissionListingPage = ({ onCreateNew }) => {
    const checklistItems = [
        { label: 'Personal Details', status: 'completed' },
        { label: 'Residence Details', status: 'completed' },
        { label: 'Emergency Contact', status: 'pending' },
        { label: 'Guardian Details', status: 'completed' },
        { label: 'Personal Documents (CNIC/B-Form)', status: 'pending' },
        { label: 'SSC Certificate', status: 'completed' },
        { label: 'HSSC Certificate', status: 'pending' },
    ];

    return (
        <div className="page-container fade-in">
            <div className="page-header-minimal">
                <div className="breadcrumb-minimal">DASHBOARD &gt; ADMISSION MANAGEMENT &gt; APPLICATIONS</div>
                <h1 className="page-title-minimal">Admission Management</h1>
            </div>

            {/* Checklist Section */}
            <div className="form-card">
                <div className="section-header">
                    <div className="section-header-icon"><CheckIcon /></div>
                    <h2 className="section-title">Profile Completion Checklist</h2>
                </div>
                <div className="checklist-grid">
                    {checklistItems.map((item, i) => (
                        <div key={i} className={`checklist-item ${item.status}`}>
                            <div className="checklist-icon">
                                {item.status === 'completed' ? <CheckIcon /> : <AlertCircleIcon />}
                            </div>
                            <span className="checklist-label">{item.label}</span>
                            <span className="checklist-status-text">{item.status.toUpperCase()}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Applications Table */}
            <div className="form-card">
                <div className="table-toolbar">
                    <h2 className="section-title" style={{ margin: 0 }}>My Applications</h2>
                    <button className="btn-add" onClick={onCreateNew}>
                        <PlusIcon /> <span>Create New Application</span>
                    </button>
                </div>
                <div className="data-table-wrapper">
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Sr#</th>
                                <th>App No</th>
                                <th>App Type</th>
                                <th>Submission Date</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td colSpan="6" className="empty-row">No application found. Click "Create New Application" to start.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

/* ═══════════════════════════════════════════════
   PAGE: New Application (Tabs)
   ═══════════════════════════════════════════════ */
export const AdmissionFormPage = ({ onCancel }) => {
    const [activeTab, setActiveTab] = useState('detail');
    const [appType, setAppType] = useState('Regular');
    const [preferences, setPreferences] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [pendingPref, setPendingPref] = useState(null);
    const [showToast, setShowToast] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);

    const [formData, setFormData] = useState({
        program: '',
        preference: ''
    });

    const handleAddClick = () => {
        if (!formData.program || !formData.preference) return;
        setPendingPref({
            program: formData.program,
            preference: formData.preference,
            department: 'Faculty of Computing & Information Technology'
        });
        setShowModal(true);
    };

    const confirmPreference = () => {
        setPreferences([...preferences, { ...pendingPref, sr: preferences.length + 1 }]);
        setShowModal(false);
        setFormData({ program: '', preference: '' });
        
        // Show success toast
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
    };

    const removePreference = (idx) => {
        const newPrefs = preferences.filter((_, i) => i !== idx).map((p, i) => ({ ...p, sr: i + 1 }));
        setPreferences(newPrefs);
    };

    return (
        <div className="page-container fade-in">
            <div className="page-header-minimal" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <div className="breadcrumb-minimal">DASHBOARD &gt; ADMISSION &gt; NEW APPLICATION</div>
                    <h1 className="page-title-minimal">Create Application</h1>
                </div>
                <button className="btn-verify" onClick={onCancel} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <ArrowRightIcon /> Back to List
                </button>
            </div>

            {/* Internal Tabs */}
            <div className="application-tabs">
                <button 
                    className={`app-tab ${activeTab === 'detail' ? 'active' : ''}`}
                    onClick={() => setActiveTab('detail')}
                >
                    Application Detail
                </button>
                <button 
                    className={`app-tab ${activeTab === 'preferences' ? 'active' : ''}`}
                    onClick={() => setActiveTab('preferences')}
                >
                    Program Preferences
                </button>
            </div>

            {/* Tab: Detail */}
            {activeTab === 'detail' && (
                <div className="form-card fade-in">
                    <div className="two-column-grid">
                        <div className="field-group">
                            <label className="field-label">Application Number</label>
                            <input type="text" className="field-input" value="APP-2026-0043" readOnly style={{ background: '#f8fafc', color: '#64748b' }} />
                        </div>
                        <div className="field-group">
                            <label className="field-label">Admission Type <span className="required">*</span></label>
                            <select className="field-input field-select" value={appType} onChange={(e) => setAppType(e.target.value)}>
                                <option value="Regular">Regular</option>
                                <option value="Lateral">Lateral (Semester 5)</option>
                                <option value="Migration">Migration</option>
                            </select>
                        </div>
                    </div>
                </div>
            )}

            {/* Tab: Preferences */}
            {activeTab === 'preferences' && (
                <div className="form-card fade-in">
                    <div className="two-column-grid">
                        <div className="field-group">
                            <label className="field-label">Pick a Program <span className="required">*</span></label>
                            <select 
                                className="field-input field-select" 
                                value={formData.program}
                                onChange={(e) => setFormData({...formData, program: e.target.value})}
                            >
                                <option value="">Select Program</option>
                                <option value="BS Computer Science">BS Computer Science</option>
                                <option value="BS Software Engineering">BS Software Engineering</option>
                                <option value="BS Information Technology">BS Information Technology</option>
                            </select>
                        </div>
                        <div className="field-group">
                            <label className="field-label">Pick a Preference <span className="required">*</span></label>
                            <select 
                                className="field-input field-select"
                                value={formData.preference}
                                onChange={(e) => setFormData({...formData, preference: e.target.value})}
                            >
                                <option value="">Select Preference</option>
                                <option value="1st Preference">1st Preference</option>
                                <option value="2nd Preference">2nd Preference</option>
                                <option value="3rd Preference">3rd Preference</option>
                            </select>
                        </div>
                    </div>
                    <div style={{ marginBottom: '25px' }}>
                        <button 
                            className="btn-add" 
                            disabled={!formData.program || !formData.preference}
                            onClick={handleAddClick}
                        >
                            <PlusIcon /> <span>ADD</span>
                        </button>
                    </div>

                    <div className="data-table-wrapper">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Sr#</th>
                                    <th>Department</th>
                                    <th>Program</th>
                                    <th>Preference</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {preferences.length === 0 ? (
                                    <tr><td colSpan="5" className="empty-row">No preference added.</td></tr>
                                ) : preferences.map((p, i) => (
                                    <tr key={i}>
                                        <td>{p.sr}</td>
                                        <td>{p.department}</td>
                                        <td>{p.program}</td>
                                        <td><span className="pref-badge">{p.preference}</span></td>
                                        <td><button className="action-btn danger" onClick={() => removePreference(i)}><TrashIcon /></button></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Form Footer Actions (for both tabs) */}
            <div className="form-actions" style={{ marginTop: '30px' }}>
                <button className="btn-verify" onClick={onCancel}>Cancel</button>
                {activeTab === 'detail' ? (
                    <button className="btn-update" onClick={() => alert("Application details updated successfully!")}>Update Detail</button>
                ) : (
                    <button 
                        className="btn-save" 
                        disabled={preferences.length === 0}
                        onClick={() => setShowSuccessModal(true)}
                    >
                        Submit Application
                    </button>
                )}
            </div>

            {/* Success Toast */}
            {showToast && (
                <div className="toast success fade-in-up">
                    <CheckIcon />
                    <span>Program preference added successfully!</span>
                </div>
            )}

            {/* Success Submission Modal */}
            {showSuccessModal && (
                <div className="modal-overlay">
                    <div className="modal-content glass-modal fade-up" style={{ textAlign: 'center', padding: '40px' }}>
                        <div className="success-icon-large fade-in">
                            <CheckIcon size={48} />
                        </div>
                        <h2 style={{ color: '#1e293b', marginBottom: '10px' }}>Application Submitted!</h2>
                        <p style={{ color: '#64748b', marginBottom: '30px' }}>Your admission application has been successfully submitted for processing. You can track your status in the application list.</p>
                        <button className="btn-primary" onClick={onCancel} style={{ width: '100%' }}>View My Applications</button>
                    </div>
                </div>
            )}

            {/* Preference Confirmation Modal */}
            {showModal && (
                <div className="modal-overlay">
                    <div className="modal-content glass-modal fade-up">
                        <div className="modal-header">
                            <h3>Confirm Program Selection</h3>
                            <button className="close-btn" onClick={() => setShowModal(false)}><XIcon /></button>
                        </div>
                        <div className="modal-body">
                            <div className="modal-info-item">
                                <label>Department:</label>
                                <span>{pendingPref?.department}</span>
                            </div>
                            <div className="modal-info-item">
                                <label>Selected Program:</label>
                                <span className="highlight-text">{pendingPref?.program}</span>
                            </div>
                            <div className="modal-info-item">
                                <label>Preference Order:</label>
                                <span className="highlight-text">{pendingPref?.preference}</span>
                            </div>
                            <p className="modal-note">Please confirm your selection. Added preferences will be considered during the admission processing.</p>
                        </div>
                        <div className="modal-footer">
                            <button className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                            <button className="btn-primary" onClick={confirmPreference}>Save Preference</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

/* ═══════════════════════════════════════════════
   PAGE: Change Password
   ═══════════════════════════════════════════════ */
export const ChangePasswordPage = () => {
    return (
        <div className="page-container fade-in">
            <div className="page-header-minimal">
                <div className="breadcrumb-minimal">DASHBOARD &gt; SETTINGS &gt; RESET PASSWORD</div>
                <h1 className="page-title-minimal">Reset to your password</h1>
            </div>

            <div className="form-card" style={{ maxWidth: '500px' }}>
                <div className="section-header">
                    <div className="section-header-icon"><LockIcon /></div>
                    <h2 className="section-title">Update Your Password</h2>
                </div>
                <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '20px' }}>
                    Choose a strong password with at least 8 characters, including letters, numbers, and symbols.
                </p>

                <div className="field-group">
                    <label className="field-label">Current Password <span className="required">*</span></label>
                    <input type="password" placeholder="••••••••" className="field-input" />
                </div>
                <div className="field-group">
                    <label className="field-label">New Password <span className="required">*</span></label>
                    <input type="password" placeholder="••••••••" className="field-input" />
                </div>
                <div className="field-group">
                    <label className="field-label">Confirm New Password <span className="required">*</span></label>
                    <input type="password" placeholder="••••••••" className="field-input" />
                </div>

                <div className="form-actions" style={{ marginTop: '20px' }}>
                    <button className="btn-save" onClick={() => alert("Password updated successfully!")}>Update Password</button>
                </div>
            </div>
        </div>
    );
};

/* ═══════════════════════════════════════════════
   PAGE: Student Dashboard (Home)
   ═══════════════════════════════════════════════ */
export const DashboardHomePage = ({ onNavigate, studentInfo }) => {
    const stats = [
        { label: 'Registration Status', value: 'Verified Student', icon: <CheckIcon />, color: '#10b981', bg: '#f0fdf4' },
        { label: 'Profile Completion', value: '75%', icon: <UserIcon size={20} />, color: '#3b82f6', bg: '#eff6ff', progress: 75 },
        { label: 'Active Applications', value: '01', icon: <ClipboardIcon />, color: '#f59e0b', bg: '#fffbeb' },
        { label: 'Documents Uploaded', value: '02 / 04', icon: <FileIcon />, color: '#8b5cf6', bg: '#f5f3ff' },
    ];

    const notifications = [
        { title: 'Welcome to Campus 360!', time: '2 mins ago', type: 'info' },
        { title: 'Complete your profile to start applications.', time: '1 hour ago', type: 'alert' },
    ];

    return (
        <div className="home-dashboard fade-in">
            {/* Welcome Banner */}
            <div className="welcome-banner fade-up">
                <div className="welcome-text">
                    <h1>Welcome Back, <span className="highlight-text-welcome">{studentInfo?.id || 'Student'}</span> 👋</h1>
                    <p>Track your student portal status and upcoming admission activities from this personalized dashboard.</p>
                </div>
                <div className="welcome-action">
                    <button className="btn-add" onClick={() => onNavigate('profile')}>
                        <PlusIcon /> <span>Apply Now</span>
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="stats-grid">
                {stats.map((stat, i) => (
                    <div key={i} className="stat-card fade-up" style={{ animationDelay: `${0.1 * (i + 1)}s` }}>
                        <div className="stat-header">
                            <div className="stat-icon-wrapper" style={{ backgroundColor: stat.bg, color: stat.color }}>
                                {stat.icon}
                            </div>
                            <div className="stat-info">
                                <span className="stat-label">{stat.label}</span>
                                <h3 className="stat-value">{stat.value}</h3>
                            </div>
                        </div>
                        {stat.progress !== undefined && (
                            <div className="stat-progress-container">
                                <div className="stat-progress-bar" style={{ width: `${stat.progress}%`, backgroundColor: stat.color }}></div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="home-content-bottom">
                {/* Recent Activity / Notifications */}
                <div className="home-section activity-section fade-up" style={{ animationDelay: '0.4s' }}>
                    <div className="section-header">
                        <div className="section-header-icon"><BellIcon /></div>
                        <h2 className="section-title">Latest Notifications</h2>
                    </div>
                    <div className="notification-list">
                        {notifications.map((notif, i) => (
                            <div key={i} className="notification-item">
                                <div className={`notif-dot ${notif.type}`}></div>
                                <div className="notif-content">
                                    <span className="notif-title">{notif.title}</span>
                                    <span className="notif-time">{notif.time}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Actions / Getting Started */}
                <div className="home-section quick-links-section fade-up" style={{ animationDelay: '0.5s' }}>
                    <div className="section-header">
                        <div className="section-header-icon"><ArrowRightIcon /></div>
                        <h2 className="section-title">Quick Actions</h2>
                    </div>
                    <div className="quick-links-grid">
                        <button className="quick-link-btn" onClick={() => onNavigate('profile')}>
                            <div className="quick-link-icon"><UserIcon size={20} /></div>
                            <span>Complete Profile</span>
                        </button>
                        <button className="quick-link-btn" onClick={() => onNavigate('application-list')}>
                            <div className="quick-link-icon"><FileIcon /></div>
                            <span>My Applications</span>
                        </button>
                        <button className="quick-link-btn" onClick={() => onNavigate('academic-info')}>
                            <div className="quick-link-icon"><BookIcon size={20}/></div>
                            <span>Academic Information</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
