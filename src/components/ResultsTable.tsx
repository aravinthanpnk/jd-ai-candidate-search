import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  createColumnHelper,
  flexRender,
} from '@tanstack/react-table';
import { ChevronLeft, ChevronRight, ExternalLink, Mail, Globe } from 'lucide-react';
import type { GitHubUser } from '../types';

interface ResultsTableProps {
  data: GitHubUser[];
}

const columnHelper = createColumnHelper<GitHubUser>();

const ResultsTable: React.FC<ResultsTableProps> = ({ data }) => {
  const columns = [
    columnHelper.accessor('avatarUrl', {
      header: '',
      cell: (info) => (
        <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
          <img
            src={info.getValue()}
            alt={info.row.original.name || 'User avatar'}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(info.row.original.name || 'User')}&background=6366f1&color=fff`;
            }}
          />
        </div>
      ),
      size: 60,
    }),
    columnHelper.accessor('name', {
      header: 'Name',
      cell: (info) => (
        <div className="min-w-0">
          <div className="font-semibold text-gray-900 truncate">
            {info.getValue() !== '-' ? info.getValue() : info.row.original.login}
          </div>
          <div className="text-sm text-gray-500 truncate">@{info.row.original.login}</div>
        </div>
      ),
      size: 200,
    }),
    columnHelper.accessor('company', {
      header: 'Company',
      cell: (info) => (
        <div className="text-sm text-gray-700 truncate max-w-[150px]">
          {info.getValue() !== '-' ? info.getValue() : 'Not specified'}
        </div>
      ),
      size: 150,
    }),
    columnHelper.accessor('location', {
      header: 'Location',
      cell: (info) => (
        <div className="text-sm text-gray-600 truncate max-w-[120px]">
          {info.getValue() !== '-' ? info.getValue() : 'Not specified'}
        </div>
      ),
      size: 120,
    }),
    columnHelper.accessor('bio', {
      header: 'Bio',
      cell: (info) => (
        <div className="text-sm text-gray-600 max-w-[250px]">
          {info.getValue() !== '-' ? (
            <span className="line-clamp-2 leading-relaxed">
              {info.getValue()}
            </span>
          ) : (
            'No bio available'
          )}
        </div>
      ),
      size: 250,
    }),
    columnHelper.accessor('followers', {
      header: 'Followers',
      cell: (info) => (
        <div className="text-sm font-medium text-center">
          {typeof info.getValue() === 'number' ? info.getValue().toLocaleString() : '-'}
        </div>
      ),
      size: 100,
    }),
    columnHelper.accessor('publicRepos', {
      header: 'Repos',
      cell: (info) => (
        <div className="text-sm font-medium text-center">
          {typeof info.getValue() === 'number' ? info.getValue() : '-'}
        </div>
      ),
      size: 80,
    }),
    columnHelper.accessor('blog', {
      header: 'Website',
      cell: (info) => (
        <div className="text-center">
          {info.getValue() !== '-' && info.getValue() ? (
            <a
              href={info.getValue().startsWith('http') ? info.getValue() : `https://${info.getValue()}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 hover:text-indigo-800 inline-flex items-center"
            >
              <Globe className="w-4 h-4" />
            </a>
          ) : (
            <span className="text-gray-400">-</span>
          )}
        </div>
      ),
      size: 80,
    }),
    columnHelper.accessor('email', {
      header: 'Email',
      cell: (info) => (
        <div className="text-center">
          {info.getValue() !== '-' && info.getValue() ? (
            <a
              href={`mailto:${info.getValue()}`}
              className="text-indigo-600 hover:text-indigo-800 inline-flex items-center"
            >
              <Mail className="w-4 h-4" />
            </a>
          ) : (
            <span className="text-gray-400">-</span>
          )}
        </div>
      ),
      size: 80,
    }),
    columnHelper.accessor('login', {
      header: 'GitHub',
      cell: (info) => (
        <div className="text-center">
          <a
            href={`https://github.com/${info.getValue()}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-600 hover:text-indigo-800 inline-flex items-center"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      ),
      size: 80,
    }),
  ];

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: {
        pageSize: 10,
      },
    },
  });

  if (data.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-12"
      >
        <div className="text-gray-500 text-lg">No candidates found for this job description.</div>
        <div className="text-gray-400 text-sm mt-2">Try adjusting your job requirements or description.</div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="premium-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id} className="border-b border-gray-200 bg-gray-50/50">
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className="px-4 py-4 text-left text-sm font-semibold text-gray-900"
                      style={{ width: header.getSize() }}
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              <AnimatePresence mode="wait">
                {table.getRowModel().rows.map((row, index) => (
                  <motion.tr
                    key={row.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td
                        key={cell.id}
                        className="px-4 py-4 text-sm"
                        style={{ width: cell.column.getSize() }}
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-700">
          Showing {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1} to{' '}
          {Math.min((table.getState().pagination.pageIndex + 1) * table.getState().pagination.pageSize, data.length)} of{' '}
          {data.length} candidates
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Previous
          </button>
          
          <span className="text-sm text-gray-700">
            Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
          </span>
          
          <button
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
            <ChevronRight className="w-4 h-4 ml-1" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ResultsTable;
