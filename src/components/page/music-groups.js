import React, { useEffect, useState } from 'react';
import musicService from '../../services/musicservice';

const service = new musicService('https://seido-webservice-307d89e1f16a.azurewebsites.net/api');
const pageSize = 10;

export function MusicGroupsPage() {
  const [groups, setGroups] = useState([]);
  const [filter, setFilter] = useState('');
  const [page, setPage] = useState(0);
  const [totalResults, setTotalResults] = useState(0);
  const [selectedGroup, setSelectedGroup] = useState(null);

  useEffect(() => {
    fetchGroups();
  }, [page, filter]);

  const fetchGroups = async () => {
    try {
      const data = await service.readMusicGroupsAsync(page, false, filter, pageSize);
      setGroups(data.pageItems || []);
      setTotalResults(data.dbItemsCount || 0);
    } catch (error) {
      console.error('Failed to fetch groups:', error);
    }
  };

  const handleSearch = () => {
    setPage(0);
    fetchGroups();
  };

  const handleShowDetails = async (id) => {
    try {
      const group = await service.readMusicGroupAsync(id, false);
      setSelectedGroup(group);
    } catch (error) {
      console.error('Failed to fetch group details:', error);
    }
  };

  const handleCloseDetails = () => {
    setSelectedGroup(null);
  };

  return (
    <main className="container mt-4">
      {!selectedGroup ? (
        <>
          <h2>Music Groups</h2>
          <div className="input-group mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Search music group..."
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
            <button className="btn btn-primary" onClick={handleSearch}>Search</button>
          </div>

          <p>Total: {totalResults} result(s)</p>
          <div className="TableContainer">
            {groups.length === 0 ? (
              <p>No music groups found.</p>
            ) : (
              groups.map((group) => (
                <div key={group.id || group.musicGroupId} className="border rounded p-3 shadow-sm mb-2 bg-light">
                  <div className="d-flex justify-content-between align-items-center">
                    <span><strong>{group.name || group.groupName || 'Unnamed Group'}</strong> ({group.strGenre || 'Unknown'}, {group.yearActive || group.establishedYear || 'Unknown'})</span>
                    <button className="btn btn-sm btn-outline-primary" onClick={() => handleShowDetails(group.id || group.musicGroupId)}>
                      Show details
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="mt-3">
            <button className="btn btn-secondary me-2" onClick={() => page > 0 && setPage(page - 1)}>Previous</button>
            <button className="btn btn-secondary" onClick={() => (page + 1) * pageSize < totalResults && setPage(page + 1)}>Next</button>
          </div>
        </>
      ) : (
        <div id="detailView">
          <h4>{selectedGroup.name || selectedGroup.groupName || 'Name missing'}</h4>
          <p><strong>Genre:</strong> {selectedGroup.strGenre || selectedGroup.genre || 'Unknown'}</p>
          <p><strong>Established Year:</strong> {selectedGroup.establishedYear || selectedGroup.yearActive || 'Unknown'}</p>

          <h5>Artists</h5>
          <ul>
            {selectedGroup.artists?.length > 0 ? (
              selectedGroup.artists.map((artist, idx) => {
                const artistName = `${artist.firstName ?? ''} ${artist.lastName ?? ''}`.trim() || 'Unknown';
                return <li key={idx}>{artistName}</li>;
              })
            ) : (
              <li>No members listed</li>
            )}
          </ul>

          <h5>Albums</h5>
          <ul>
            {selectedGroup.albums?.length > 0 ? (
              selectedGroup.albums.map((album, idx) => (
                <li key={idx}>{album.name ?? 'Unknown album'}{album.releaseYear ? ` (${album.releaseYear})` : ''}</li>
              ))
            ) : (
              <li>No albums listed</li>
            )}
          </ul>

          <button className="btn btn-outline-secondary mt-3" onClick={handleCloseDetails}>Back to the list</button>
        </div>
      )}
    </main>
  );
}
