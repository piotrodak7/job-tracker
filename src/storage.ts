import type { JobApplication } from "./types";

const APPLICATIONS_KEY = 'job-tracker:applications';

export function loadApplications(): JobApplication[] {
    const stored = localStorage.getItem(APPLICATIONS_KEY);

    if (stored === null) {
        return [];
    }

    try {
        const parseStored  = JSON.parse(stored);
        return Array.isArray(parseStored) ? parseStored : [];
    } catch {
        return [];
    }
}

export function saveApplications(applications: JobApplication[]) {
    try {
        localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(applications));
    } catch(e) {
        console.error(e);
     }
}