import { ApolloClient, InMemoryCache, gql, createHttpLink } from '@apollo/client';
import type { Note, CreateNoteInput, UpdateNoteInput, ExportResult } from '../types/Note';

// Configure Apollo Client
const httpLink = createHttpLink({
  uri: import.meta.env.VITE_GRAPHQL_URL || 'https://a13r3uzhqd.execute-api.us-east-1.amazonaws.com/prod/graphql',
});

export const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
  defaultOptions: {
    watchQuery: {
      errorPolicy: 'all',
    },
    query: {
      errorPolicy: 'all',
    },
  },
});

// GraphQL Queries
export const GET_NOTES = gql`
  query GetNotes {
    notes {
      id
      title
      content
      tags
      createdAt
      updatedAt
    }
  }
`;

export const GET_NOTE = gql`
  query GetNote($id: ID!) {
    note(id: $id) {
      id
      title
      content
      tags
      createdAt
      updatedAt
    }
  }
`;

// GraphQL Mutations
export const CREATE_NOTE = gql`
  mutation CreateNote($input: CreateNoteInput!) {
    createNote(input: $input) {
      id
      title
      content
      tags
      createdAt
      updatedAt
    }
  }
`;

export const UPDATE_NOTE = gql`
  mutation UpdateNote($id: ID!, $input: UpdateNoteInput!) {
    updateNote(id: $id, input: $input) {
      id
      title
      content
      tags
      createdAt
      updatedAt
    }
  }
`;

export const DELETE_NOTE = gql`
  mutation DeleteNote($id: ID!) {
    deleteNote(id: $id)
  }
`;

export const EXPORT_NOTE_TO_PDF = gql`
  mutation ExportNoteToPdf($id: ID!) {
    exportNoteToPdf(id: $id) {
      url
      expiresAt
    }
  }
`;

// Type definitions for query results
export type GetNotesData = {
  notes: Note[];
};

export type GetNoteData = {
  note: Note;
};

export type CreateNoteData = {
  createNote: Note;
};

export type UpdateNoteData = {
  updateNote: Note;
};

export type DeleteNoteData = {
  deleteNote: boolean;
};

export type ExportNoteToPdfData = {
  exportNoteToPdf: ExportResult;
};