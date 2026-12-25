import React, { useState } from 'react';
import Modal from '../common/Modal';
import { useApp } from '../../context/AppContext';
import { parseResumeFile, extractSkillsFromText } from '../../lib/resumeParser';
import { UploadCloud, FileText, CheckCircle2, Sparkles, Check } from 'lucide-react';

const getCurrentIsoTimestamp = () => new Date().toISOString();

export default function ResumeUploadModal({ isOpen, onClose }) {
  const { studentProfile, updateProfile, addToast } = useApp();

  const [activeMode, setActiveMode] = useState('upload'); // 'upload' | 'paste'
  const [file, setFile] = useState(null);
  const [pastedText, setPastedText] = useState('');
  const [parsing, setParsing] = useState(false);
  const [extractedData, setExtractedData] = useState(null);
  const [selectedSkills, setSelectedSkills] = useState([]);

  const handleFileChange = async (e) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;
    setFile(selectedFile);
    processFile(selectedFile);
  };

  const processFile = async (f) => {
    setParsing(true);
    try {
      const result = await parseResumeFile(f);
      setExtractedData(result);
      setSelectedSkills(result.detectedSkills.map(s => s.name));
    } catch (err) {
      console.error(err);
      addToast('Failed to parse resume: ' + err.message, 'error');
    } finally {
      setParsing(false);
    }
  };

  const handlePasteExtract = () => {
    if (!pastedText.trim()) {
      addToast('Please paste your resume text first', 'info');
      return;
    }
    setParsing(true);
    try {
      const result = extractSkillsFromText(pastedText);
      setExtractedData({
        fileName: 'Pasted_Resume_Text.txt',
        ...result
      });
      setSelectedSkills(result.detectedSkills.map(s => s.name));
    } catch (err) {
      addToast('Error extracting skills: ' + err.message, 'error');
    } finally {
      setParsing(false);
    }
  };

  const toggleSkillSelection = (skillName) => {
    if (selectedSkills.includes(skillName)) {
      setSelectedSkills(selectedSkills.filter(s => s !== skillName));
    } else {
      setSelectedSkills([...selectedSkills, skillName]);
    }
  };

  const handleConfirmAndSave = () => {
    if (!extractedData) return;

    // Build skill objects for profile
    const currentSkills = studentProfile.skills || [];
    const newSkillsToAdd = [];

    extractedData.detectedSkills.forEach(detected => {
      if (selectedSkills.includes(detected.name)) {
        const alreadyHas = currentSkills.some(cs => {
          const cName = typeof cs === 'string' ? cs : cs.name;
          return cName.toLowerCase() === detected.name.toLowerCase();
        });
        if (!alreadyHas) {
          newSkillsToAdd.push({
            name: detected.name,
            level: detected.level || 'Intermediate',
            category: detected.category || 'General'
          });
        }
      }
    });

    const updatedProfile = {
      ...studentProfile,
      resumeFileName: extractedData.fileName || file?.name || 'Uploaded_Resume.pdf',
      resumeUploadedAt: getCurrentIsoTimestamp(),
      skills: [...currentSkills, ...newSkillsToAdd]
    };

    // Also update contact/academic hints if detected and missing
    if (extractedData.contactInfo?.degree && !studentProfile.qualification) {
      updatedProfile.qualification = extractedData.contactInfo.degree;
    }
    if (extractedData.contactInfo?.cgpa && !studentProfile.cgpa) {
      updatedProfile.cgpa = extractedData.contactInfo.cgpa;
    }

    updateProfile(updatedProfile);
    addToast(`Extracted and added ${newSkillsToAdd.length} skills to your profile!`, 'success');
    handleResetAndClose();
  };

  const handleResetAndClose = () => {
    setFile(null);
    setPastedText('');
    setExtractedData(null);
    setSelectedSkills([]);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleResetAndClose}
      title="Resume Skill Extractor"
      subtitle="Upload your resume or paste its text. Our intelligent NLP engine extracts technical skills for verification."
      maxWidth="max-w-2xl"
    >
      <div className="space-y-5">
        {/* Step 1: Input method if not yet parsed */}
        {!extractedData ? (
          <div>
            {/* Mode Tabs */}
            <div className="flex border-b border-slate-200 mb-4">
              <button
                type="button"
                onClick={() => setActiveMode('upload')}
                className={`pb-2.5 px-4 text-xs font-semibold border-b-2 transition-all ${
                  activeMode === 'upload'
                    ? 'border-brand-600 text-brand-600'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                Upload File (PDF / TXT / DOCX)
              </button>
              <button
                type="button"
                onClick={() => setActiveMode('paste')}
                className={`pb-2.5 px-4 text-xs font-semibold border-b-2 transition-all ${
                  activeMode === 'paste'
                    ? 'border-brand-600 text-brand-600'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                Paste Resume Text
              </button>
            </div>

            {activeMode === 'upload' ? (
              <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 hover:border-brand-500 hover:bg-brand-50/20 rounded-2xl p-8 cursor-pointer transition-all">
                <input
                  type="file"
                  accept=".pdf,.txt,.doc,.docx,.rtf"
                  className="hidden"
                  onChange={handleFileChange}
                />
                <div className="w-14 h-14 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center mb-3 shadow-subtle">
                  <UploadCloud className="w-7 h-7" />
                </div>
                <p className="text-sm font-semibold text-slate-800">
                  Click to browse or drag and drop your resume
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Supports PDF, TXT, DOCX files up to 10MB
                </p>
                <span className="mt-4 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-700 shadow-subtle">
                  Select File from Computer
                </span>
              </label>
            ) : (
              <div className="space-y-3">
                <textarea
                  rows={8}
                  value={pastedText}
                  onChange={(e) => setPastedText(e.target.value)}
                  placeholder="Paste your resume contents here (e.g. Technical Skills, Projects, Education, Work Experience)..."
                  className="w-full text-xs font-mono p-3.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none"
                />
                <button
                  type="button"
                  onClick={handlePasteExtract}
                  disabled={parsing || !pastedText.trim()}
                  className="btn-primary w-full"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Extract Skills from Text</span>
                </button>
              </div>
            )}

            {parsing && (
              <div className="flex items-center justify-center gap-3 p-6 text-sm text-brand-700">
                <div className="w-5 h-5 border-2 border-brand-600 border-t-transparent rounded-full animate-spin" />
                <span>Tokenizing and matching skills against catalogue...</span>
              </div>
            )}
          </div>
        ) : (
          /* Step 2: Review and Confirm Extracted Skills */
          <div className="space-y-4">
            <div className="flex items-center justify-between bg-brand-50/60 border border-brand-100 p-3.5 rounded-xl">
              <div className="flex items-center gap-2.5">
                <FileText className="w-5 h-5 text-brand-600" />
                <div>
                  <p className="text-xs font-bold text-slate-900">{extractedData.fileName}</p>
                  <p className="text-[11px] text-slate-500">
                    Detected {extractedData.detectedSkills.length} skills across categories
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setExtractedData(null)}
                className="text-xs text-slate-500 hover:text-slate-800 underline"
              >
                Change File
              </button>
            </div>

            {/* Extracted Skills Checklist */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Detected Skills (Select which to add to your profile)
                </h4>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedSkills(extractedData.detectedSkills.map(s => s.name))}
                    className="text-[11px] text-brand-600 font-semibold hover:underline"
                  >
                    Select All
                  </button>
                  <span className="text-slate-300">•</span>
                  <button
                    type="button"
                    onClick={() => setSelectedSkills([])}
                    className="text-[11px] text-slate-500 font-semibold hover:underline"
                  >
                    Deselect All
                  </button>
                </div>
              </div>

              {extractedData.detectedSkills.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-60 overflow-y-auto p-1">
                  {extractedData.detectedSkills.map((skill) => {
                    const isSelected = selectedSkills.includes(skill.name);
                    return (
                      <div
                        key={skill.id}
                        onClick={() => toggleSkillSelection(skill.name)}
                        className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-brand-50/80 border-brand-300 shadow-subtle'
                            : 'bg-white border-slate-200 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <div
                            className={`w-4 h-4 rounded flex items-center justify-center shrink-0 transition-colors ${
                              isSelected ? 'bg-brand-600 text-white' : 'border border-slate-300'
                            }`}
                          >
                            {isSelected && <Check className="w-3 h-3" />}
                          </div>
                          <span className="text-xs font-semibold text-slate-900 truncate">
                            {skill.name}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-400 bg-white/80 px-1.5 py-0.5 rounded border border-slate-100 shrink-0">
                          {skill.category.split(' ')[0]}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-center text-xs text-slate-500">
                  No recognized skills could be extracted from this text. You can add skills manually in your profile!
                </div>
              )}
            </div>

            {/* Extracted Details summary */}
            {extractedData.contactInfo && (
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
                <span className="font-bold text-slate-700">Detected Profile Highlights:</span>
                <div className="grid grid-cols-2 gap-2 text-slate-600 text-[11px] pt-1">
                  <div>Degree: {extractedData.contactInfo.degree || 'Not detected'}</div>
                  <div>CGPA: {extractedData.contactInfo.cgpa || 'Not detected'}</div>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmAndSave}
                disabled={selectedSkills.length === 0}
                className="btn-primary"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Save {selectedSkills.length} Skills to Profile</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
