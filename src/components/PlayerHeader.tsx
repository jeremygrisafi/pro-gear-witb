import { ReactNode } from 'react';
import Link from 'next/link';
import Card from './ui/Card';
import Button from './ui/Button';
import Badge from './ui/Badge';

interface PlayerHeaderProps {
  name: string;
  imageUrl?: string | null;
  nationality?: string | null;
  bio?: string | null;
  lastUpdated: Date;
  bagSlotsCount: number;
  sourcesCount: number;
  updatesCount: number;
  slug: string;
  children?: ReactNode;
}

export default function PlayerHeader({
  name,
  imageUrl,
  nationality,
  bio,
  lastUpdated,
  bagSlotsCount,
  sourcesCount,
  updatesCount,
  slug,
  children,
}: PlayerHeaderProps) {
  return (
    <Card className="relative">
      {/* Updated Badge */}
      <div className="absolute top-4 right-4">
        <Badge variant="success" size="sm">
          Updated {new Date(lastUpdated).toLocaleDateString()}
        </Badge>
      </div>

      <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
        {imageUrl && (
          <img
            src={imageUrl}
            alt={name}
            className="w-24 h-24 rounded-full object-cover flex-shrink-0 border-4 border-green-600 dark:border-green-500 shadow-md"
          />
        )}
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            {name}
          </h1>
          {nationality && (
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-3">
              {nationality}
            </p>
          )}
          {bio && (
            <p className="text-gray-600 dark:text-gray-400 mb-4">{bio}</p>
          )}
          <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400">
            <span>{bagSlotsCount} items in bag</span>
            {sourcesCount > 0 && (
              <>
                <span>•</span>
                <span>{sourcesCount} sources</span>
              </>
            )}
            {updatesCount > 0 && (
              <>
                <span>•</span>
                <span>{updatesCount} updates</span>
              </>
            )}
          </div>
        </div>
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
          <Link href={`/compare?player1=${slug}`}>
            <Button variant="primary" size="md">
              Compare
            </Button>
          </Link>
          <Button variant="outline" size="md">
            Share
          </Button>
          {children}
        </div>
      </div>
    </Card>
  );
}
