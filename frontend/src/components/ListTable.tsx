import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Box,
  Chip,
  Button,
} from '@mui/material';
import {
  Delete as DeleteIcon,
  Edit as EditIcon,
  Add as AddIcon,
} from '@mui/icons-material';

interface Column {
  id: string;
  label: string;
  align?: 'inherit' | 'left' | 'center' | 'right' | 'justify';
  format?: (value: any) => string | JSX.Element;
}

interface ListTableProps {
  columns: Column[];
  rows: any[];
  isLoading?: boolean;
  onAdd?: () => void;
  onEdit?: (item: any) => void;
  onDelete?: (item: any) => void;
  title?: string;
  emptyMessage?: string;
  showActions?: boolean;
}

export const ListTable = ({
  columns,
  rows,
  isLoading = false,
  onAdd,
  onEdit,
  onDelete,
  title,
  emptyMessage = 'No hay datos disponibles',
  showActions = true,
}: ListTableProps) => {
  if (isLoading) {
    return (
      <Box sx={{ py: 4, textAlign: 'center' }}>
        Cargando...
      </Box>
    );
  }

  return (
    <Box>
      {title && (
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6">{title}</Typography>
          {onAdd && (
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={onAdd}
              sx={{
                background: 'linear-gradient(135deg, #0B5FFF 0%, #2E9AFE 50%, #66CCFF 100%)',
              }}
            >
              Agregar
            </Button>
          )}
        </Box>
      )}

      {rows.length === 0 ? (
        <Box sx={{ py: 4, textAlign: 'center' }}>
          <Typography color="textSecondary">{emptyMessage}</Typography>
        </Box>
      ) : (
        <TableContainer component={Paper} sx={{ boxShadow: 2 }}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                {columns.map((column) => (
                  <TableCell
                    key={column.id}
                    align={column.align || 'left'}
                    sx={{ fontWeight: 600, color: '#0B5FFF' }}
                  >
                    {column.label}
                  </TableCell>
                ))}
                {showActions && (
                  <TableCell align="center" sx={{ fontWeight: 600, color: '#0B5FFF' }}>
                    Acciones
                  </TableCell>
                )}
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row, index) => (
                <TableRow
                  key={row.id || index}
                  sx={{
                    '&:hover': { backgroundColor: 'rgba(11, 95, 255, 0.05)' },
                    '&:last-child td, &:last-child th': { border: 0 },
                  }}
                >
                  {columns.map((column) => (
                    <TableCell key={column.id} align={column.align || 'left'}>
                      {column.format
                        ? column.format(row[column.id])
                        : row[column.id]}
                    </TableCell>
                  ))}
                  {showActions && (
                    <TableCell align="center">
                      <Box sx={{ display: 'flex', gap: 0.5, justifyContent: 'center' }}>
                        {onEdit && (
                          <IconButton
                            size="small"
                            color="primary"
                            onClick={() => onEdit(row)}
                            title="Editar"
                          >
                            <EditIcon />
                          </IconButton>
                        )}
                        {onDelete && (
                          <IconButton
                            size="small"
                            color="error"
                            onClick={() => onDelete(row)}
                            title="Eliminar"
                          >
                            <DeleteIcon />
                          </IconButton>
                        )}
                      </Box>
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
};

import { Typography } from '@mui/material';
